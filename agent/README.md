# הסוכן של כפר הזהב

## התקנה (פעם אחת בכל מחשב)

מתוך התיקייה `agent`, שורה אחר שורה:

```
py -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

אם אין קובץ `.env`, יוצרים אותו לפי `.env.example`. המפתח נשמר רק שם.

## בדיקות (בלי אינטרנט ובלי מפתח)

```
.\.venv\Scripts\python.exe test_agent.py
```

בסוף צריך להופיע `OK`.

## הפעלת השרת

```
.\.venv\Scripts\python.exe server.py
```

השרת עולה על `http://127.0.0.1:8000`. שרת Express צריך לרוץ במקביל.

## שני מצבים

ב-`.env`, בשורה `AGENT_MODE`:

- `demo`: בלי AI. החישובים אמיתיים, והטקסט קבוע. מתאים לפיתוח.
- `openai`: עם המודל.

## הקבצים

| קובץ | תפקיד |
|---|---|
| `server.py` | השרת: הודעה חדשה, ואישור או ביטול |
| `agent.py` | הבנת הבקשה, ופעולה 1: מה חסר להזמנה |
| `production_plan.py` | פעולה 2: ה-workflow והאישור האנושי |
| `calculations.py` | כל החישובים, בלי AI |
| `tools.py` | שליפת הכפר מ-Express עם הטוקן |
| `llm.py` | המקום היחיד שפונה ל-OpenAI |
| `schemas.py` | המבנה של כל מה שנכנס ויוצא |
| `logger.py` | עלות, זמן והגבלת שימוש |
| `config.py` | ההגדרות מ-`.env` |
| `test_agent.py`, `sample_data.json` | בדיקות ונתונים לבדיקה |
| `check_connection.py` | בדיקת החיבור ל-OpenAI |
