import time
import sys
import httpx

url = "http://127.0.0.1:8000/docs"
for i in range(30):
    try:
        r = httpx.get(url, timeout=10.0)
        print("status", r.status_code)
        print(r.text[:400])
        sys.exit(0)
    except Exception as e:
        print(f"try {i+1}: {e}")
        time.sleep(2)
print("timeout")
sys.exit(2)
