import httpx
import json

url = "http://127.0.0.1:8000/ask-recruiter"
payload = {"question": "What is in the screening checklist for Python?"}
with httpx.Client() as c:
    r = c.post(url, json=payload, timeout=30.0)
    print(r.status_code)
    try:
        print(json.dumps(r.json(), indent=2))
    except Exception:
        print(r.text)
