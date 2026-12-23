"""המקום היחיד בפרויקט שפונה ל-OpenAI."""
import json
import os

import truststore

truststore.inject_into_ssl()  # משתמש באישורי האבטחה של Windows

from openai import OpenAI, OpenAIError  # noqa: E402

from config import AGENT_MODE, MODEL, AgentError  # noqa: E402

_client = None


def get_client():
    global _client
    if _client is None:
        _client = OpenAI(
            base_url=os.environ["OPENAI_BASE_URL"],
            api_key=os.environ["OPENAI_API_KEY"],
            timeout=30,
            max_retries=0,
        )
    return _client


def ask(feature, instructions, facts, schema, logger, demo):
    """שואל את המודל ומחזיר תשובה במבנה schema.

    facts - הנתונים שהקוד חישב.
    demo  - התשובה שתוחזר במצב הדגמה, בלי לפנות למודל.
    """
    if AGENT_MODE == "demo":
        logger.call(feature, "demo", lambda: None)
        return demo

    def send():
        return get_client().responses.parse(
            model=MODEL,
            instructions=instructions,
            input=json.dumps(facts, ensure_ascii=False),
            text_format=schema,
        )

    try:
        answer = logger.call(feature, MODEL, send).output_parsed
    except KeyError as error:
        raise AgentError("חסרה הגדרה בקובץ .env של הסוכן.") from error
    except (OpenAIError, ValueError) as error:
        details = f"{error} {getattr(error, 'body', '')}"
        print("LLM ERROR:", details[:300])  # לטרמינל בלבד
        if "Content blocked" in details or "netfree" in details:
            raise AgentError("ההודעה נחסמה בסינון.") from error
        raise AgentError("הסוכן לא זמין כרגע. נסי שוב בעוד רגע.") from error
    if answer is None:
        raise AgentError("לא הצלחתי לענות על זה. נסי לנסח אחרת.")
    return answer
