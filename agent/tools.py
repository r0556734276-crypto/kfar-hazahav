"""הכלים של הסוכן: שליפת נתונים משרת Express."""
import httpx

from config import EXPRESS_URL, AgentError


def get_village(token: str) -> dict:
    """מחזיר את הכפר של השחקנית שהטוקן שייך לה. השרת לא מחזיר כפר של אחרת."""
    try:
        response = httpx.get(
            f"{EXPRESS_URL}/api/village",
            headers={"Authorization": f"Bearer {token}"},
            timeout=10,
        )
    except httpx.HTTPError as error:
        raise AgentError("שרת המשחק לא זמין כרגע.") from error

    if response.status_code == 401:
        raise AgentError("ההתחברות פגה. נא להתחבר מחדש.")
    if response.status_code != 200:
        raise AgentError("לא הצלחתי לקרוא את מצב הכפר.")
    return response.json()["state"]
