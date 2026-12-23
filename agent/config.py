"""כל ההגדרות של הסוכן, נקראות מהקובץ .env"""
import os
from pathlib import Path

from dotenv import load_dotenv

load_dotenv(Path(__file__).with_name(".env"))

AGENT_MODE = os.getenv("AGENT_MODE", "demo")
MODEL = os.getenv("OPENAI_MODEL", "")
EXPRESS_URL = os.getenv("EXPRESS_URL", "http://127.0.0.1:3000")
DAILY_CALL_LIMIT = int(os.getenv("DAILY_CALL_LIMIT", "50"))
INPUT_PRICE = float(os.getenv("INPUT_PRICE_PER_MILLION", "0"))
OUTPUT_PRICE = float(os.getenv("OUTPUT_PRICE_PER_MILLION", "0"))


class AgentError(Exception):
    """שגיאה עם הודעה שאפשר להציג לשחקנית."""
