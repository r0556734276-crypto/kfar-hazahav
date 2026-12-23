"""המבנה המדויק של כל מה שנכנס ויוצא מהסוכן."""
from typing import Literal

from pydantic import BaseModel, Field

Place = Literal[
    "field-corn", "field-wheat", "field-peanut",
    "mill", "bakery", "dairy", "factory", "barn", "goats", "coop",
    "orders", "warehouse",
]


# ---------- מה שהמודל מחזיר ----------

class Decision(BaseModel):
    """איזו פעולה השחקנית ביקשה."""
    action: Literal["order_guide", "production_plan", "other"]
    orderId: str | None


class GuideAction(BaseModel):
    """ניווט למקום, או הדגשה של מתכון בתוך מבנה."""
    type: Literal["navigate", "highlight"]
    place: Place
    recipe: int | None


class GuideAnswer(BaseModel):
    text: str
    actions: list[GuideAction]


# ---------- מה שחוזר ל-Angular ----------

class MakeAction(BaseModel):
    """הכנסת מוצר לתור. נוצר רק בקוד, ורק אחרי אישור."""
    type: Literal["make"] = "make"
    building: str
    recipe: int


class PlanJob(BaseModel):
    building: str
    buildingName: str
    output: str
    outputName: str
    count: int
    profit: int


class PlanWarning(BaseModel):
    item: str
    itemName: str
    used: int
    neededForOrders: int


class Approval(BaseModel):
    threadId: str
    jobs: list[PlanJob]
    warnings: list[PlanWarning]
    totalProfit: int


class LogRecord(BaseModel):
    feature: str
    model: str
    inputTokens: int
    outputTokens: int
    costUsd: float
    durationMs: int
    status: str


class AgentResponse(BaseModel):
    text: str
    actions: list[GuideAction | MakeAction] = []
    approval: Approval | None = None
    logs: list[LogRecord] = []


# ---------- מה שמגיע מ-Express ----------

class ChatRequest(BaseModel):
    message: str = Field(min_length=1, max_length=500)
    userId: str
    token: str
    usedToday: int = 0
    gameConfig: dict


class ApproveRequest(BaseModel):
    threadId: str
    approved: bool
    userId: str
    token: str
