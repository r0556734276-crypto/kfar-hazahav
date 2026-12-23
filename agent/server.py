"""שרת הסוכן. רק שרת Express פונה אליו."""
from fastapi import FastAPI

from agent import HELP_TEXT, decide, run_order_guide
from config import AGENT_MODE, AgentError
from logger import AgentLogger
from production_plan import finish_plan, start_plan
from schemas import AgentResponse, ApproveRequest, ChatRequest
from tools import get_village

app = FastAPI()


@app.post("/agent/chat")
def chat(request: ChatRequest) -> AgentResponse:
    """הודעה חדשה מהצ'אט."""
    logger = AgentLogger(request.usedToday)
    actions, approval = [], None
    try:
        village = get_village(request.token)
        decision = decide(request.message, village, logger)

        if decision.action == "order_guide":
            text, actions = run_order_guide(decision.orderId, village, request.gameConfig, logger)
        elif decision.action == "production_plan":
            text, approval = start_plan(request.userId, request.token, request.gameConfig, logger)
        else:
            text = HELP_TEXT
    except AgentError as error:
        text = str(error)
    return AgentResponse(text=text, actions=actions, approval=approval, logs=logger.records)


@app.post("/agent/approve")
def approve(request: ApproveRequest) -> AgentResponse:
    """השחקנית אישרה או ביטלה הצעה."""
    actions = []
    try:
        text, actions = finish_plan(
            request.threadId, request.approved, request.userId, request.token)
    except AgentError as error:
        text = str(error)
    return AgentResponse(text=text, actions=actions)


if __name__ == "__main__":
    import uvicorn

    print("Agent mode:", AGENT_MODE)
    uvicorn.run(app, host="127.0.0.1", port=8000)
