"""פעולה 2: מה כדאי להכין עכשיו. workflow עם אישור אנושי.

get_state -> calculate_plan -> check_orders -> summarize -> human_approval
                                                             |- yes -> add_to_queue
                                                             |- no  -> end
"""
import uuid
from typing import TypedDict

from langgraph.checkpoint.memory import InMemorySaver
from langgraph.graph import END, START, StateGraph
from langgraph.types import Command, interrupt
from pydantic import BaseModel

import calculations as calc
import tools
from config import AgentError
from llm import ask

SUMMARY_INSTRUCTIONS = """You help a player in a farm management web game.
First summarize the warehouse and the free places in the queues, then present the plan.
Write in Hebrew, addressing one woman, up to 4 short sentences, in a calm and respectful tone.
Use only the numbers you are given. Do not calculate. Call it a worthwhile plan, not the best one.
If there are warnings, mention them. End by asking for approval."""

NOTHING_TEXT = "אין כרגע מה להכין: חסרים חומרים, או שהתורים מלאים."


class Summary(BaseModel):
    text: str


class PlanState(TypedDict, total=False):
    token: str
    config: dict
    village: dict
    jobs: list
    warnings: list
    text: str
    approved: bool
    actions: list


def get_state(state: PlanState):
    """שולף את הכפר מהשרת."""
    return {"village": tools.get_village(state["token"])}


def calculate_plan(state: PlanState):
    """מחשב הצעה משתלמת."""
    jobs = calc.calculate_plan(state["village"], state["config"])
    return {"jobs": jobs, "actions": [], "text": "" if jobs else NOTHING_TEXT}


def check_orders(state: PlanState):
    """בודק אם ההצעה לוקחת חומר שהזמנה צריכה."""
    return {"warnings": calc.find_warnings(state["jobs"], state["village"], state["config"])}


def summarize(state: PlanState, config):
    """הקריאה היחידה למודל בגרף: ניסוח הסיכום. הלוגר מגיע מ-config של LangGraph."""
    game, village = state["config"], state["village"]
    jobs = calc.group_jobs(state["jobs"], game)
    profit = sum(job["profit"] for job in state["jobs"])
    slots = calc.free_slots(village, game)
    stock = {calc.item_name(i, game): qty for i, qty in village["inventory"].items() if qty > 0}

    listed = ", ".join(f"{job['count']} × {job['outputName']}" for job in jobs)
    demo = (f"במחסן יש {len(stock)} סוגי פריטים, ובתורים {sum(slots.values())} מקומות פנויים. "
            f"הצעה משתלמת: {listed}. הרווח הצפוי: {profit} מטבעות. לאשר?")

    answer = ask(
        "production_plan", SUMMARY_INSTRUCTIONS,
        {
            "warehouse": stock,
            "freePlaces": {game["buildings"][b]["name"]: n for b, n in slots.items()},
            "plan": [{"item": j["outputName"], "batches": j["count"], "profit": j["profit"]} for j in jobs],
            "totalProfit": profit,
            "warnings": state["warnings"],
        },
        Summary, config["configurable"]["logger"], demo=Summary(text=demo),
    )
    return {"text": answer.text}


def human_approval(state: PlanState):
    """כאן הגרף עוצר ומחכה לתשובה של השחקנית."""
    approved = interrupt("waiting for approval")
    return {"approved": approved}


def add_to_queue(state: PlanState):
    """בודק שוב שהכול אפשרי, ומכין פעולות שיתבצעו ב-Angular."""
    village = tools.get_village(state["token"])
    jobs = calc.still_possible(state["jobs"], village, state["config"])
    actions = [{"type": "make", "building": j["building"], "recipe": j["recipe"]} for j in jobs]

    if not jobs:
        text = "המצב בכפר השתנה, וההצעה כבר לא אפשרית. אפשר לבקש הצעה חדשה."
    elif len(jobs) < len(state["jobs"]):
        text = f"המצב בכפר השתנה, ולכן רק {len(jobs)} מתוך {len(state['jobs'])} עבודות נכנסות לתור."
    else:
        text = "מצוין, הכול נכנס לתור."
    return {"actions": actions, "text": text}


def build_graph():
    graph = StateGraph(PlanState)
    for node in (get_state, calculate_plan, check_orders, summarize, human_approval, add_to_queue):
        graph.add_node(node.__name__, node)

    graph.add_edge(START, "get_state")
    graph.add_edge("get_state", "calculate_plan")
    graph.add_conditional_edges(
        "calculate_plan", lambda s: "check_orders" if s["jobs"] else END, ["check_orders", END])
    graph.add_edge("check_orders", "summarize")
    graph.add_edge("summarize", "human_approval")
    graph.add_conditional_edges(
        "human_approval", lambda s: "add_to_queue" if s["approved"] else END, ["add_to_queue", END])
    graph.add_edge("add_to_queue", END)
    return graph.compile(checkpointer=InMemorySaver())


graph = build_graph()
waiting = {}  # threadId -> userId: מי צריכה לאשר כל הצעה


def start_plan(user_id, token, config, logger):
    """מריץ את הגרף עד העצירה. מחזיר טקסט ובקשת אישור."""
    thread_id = str(uuid.uuid4())
    run = {"configurable": {"thread_id": thread_id, "logger": logger}}
    state = graph.invoke({"token": token, "config": config}, run)

    if not state["jobs"]:
        graph.checkpointer.delete_thread(thread_id)
        return state["text"], None

    # לכל שחקנית הצעה אחת פתוחה. הצעה חדשה מבטלת את הקודמת
    for old_id in [t for t, owner in waiting.items() if owner == user_id]:
        waiting.pop(old_id)
        graph.checkpointer.delete_thread(old_id)
    waiting[thread_id] = user_id

    approval = {
        "threadId": thread_id,
        "jobs": calc.group_jobs(state["jobs"], config),
        "warnings": state["warnings"],
        "totalProfit": sum(job["profit"] for job in state["jobs"]),
    }
    return state["text"], approval


def finish_plan(thread_id, approved, user_id, token):
    """ממשיך את הגרף מנקודת העצירה. מחזיר טקסט ופעולות."""
    if waiting.get(thread_id) != user_id:
        raise AgentError("ההצעה כבר לא פעילה. אפשר לבקש הצעה חדשה.")
    waiting.pop(thread_id)  # כך לחיצה כפולה לא מבצעת פעמיים

    run = {"configurable": {"thread_id": thread_id}}
    try:
        state = graph.invoke(Command(resume=approved, update={"token": token}), run)
    finally:
        graph.checkpointer.delete_thread(thread_id)

    if not approved:
        return "ביטלתי. שום דבר בכפר לא השתנה.", []
    return state["text"], state["actions"]
