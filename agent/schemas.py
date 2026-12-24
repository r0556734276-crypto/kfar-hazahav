"""המבנה של מה שנכנס לסוכן ויוצא ממנו."""
from typing import Literal

from pydantic import BaseModel


class ChatRequest(BaseModel):
    """מה שמגיע משרת Express."""
    message: str
    userId: str
    token: str
    gameConfig: dict


class Decision(BaseModel):
    """התשובה של ה-AI: איזו פעולה השחקנית ביקשה, ועל איזו הזמנה."""
    action: Literal["order_guide", "production_plan", "other"]
    orderId: str | None


class GuideAnswer(BaseModel):
    """ההסבר שה-AI כותב לשחקנית."""
    text: str   