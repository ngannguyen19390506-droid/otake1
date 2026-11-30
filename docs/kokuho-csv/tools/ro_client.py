"""Read-only client for the まるくる production admin API.

Only POST /admin/login and GET requests to whitelisted paths are allowed.
Credentials come from env vars MARUKURU_USER / MARUKURU_PASS (never hard-code them).
Downloaded data goes to docs/kokuho-csv/.prod-data/ (gitignored) — delete it after analysis.

Usage (Git Bash: set MSYS_NO_PATHCONV=1 so "/admin/..." is not rewritten to a Windows path):
  python ro_client.py login
  python ro_client.py get /admin/services out.json get_all=true
"""
import json
import os
import re
import sys
import urllib.parse
import urllib.request

BASE = os.environ.get("MARUKURU_API", "https://api.marukuru.line-sys.com/api/v1")
HERE = os.path.dirname(os.path.abspath(__file__))
DATA_DIR = os.path.join(HERE, "..", ".prod-data")
TOKEN_FILE = os.path.join(DATA_DIR, "token")

# Reviewed in code: these GET handlers do not write. Do NOT add /admin/recipients/:id (it calls update).
ALLOW = [
    r"^/admin/patients$", r"^/admin/patients/\d+$",
    r"^/admin/insurance_cards$", r"^/admin/public_expenses$", r"^/admin/recipients$",
    r"^/admin/services$", r"^/admin/treatment_improvements$", r"^/admin/system_management_profiles$",
    r"^/admin/nursing_staffs$", r"^/admin/nursing_staffs/\d+$",
    r"^/admin/nursing_care_histories$",
]


def login():
    user, pw = os.environ.get("MARUKURU_USER"), os.environ.get("MARUKURU_PASS")
    if not user or not pw:
        raise SystemExit("Set MARUKURU_USER and MARUKURU_PASS env vars")
    req = urllib.request.Request(
        BASE + "/admin/login",
        data=json.dumps({"user_code": user, "password": pw}).encode(),
        headers={"Content-Type": "application/json"},
        method="POST",
    )
    res = json.load(urllib.request.urlopen(req, timeout=30))
    os.makedirs(DATA_DIR, exist_ok=True)
    with open(TOKEN_FILE, "w") as f:
        f.write(res["access_token"])
    return res.get("user_name")


def get(path, **query):
    if not any(re.match(a, path) for a in ALLOW):
        raise SystemExit("BLOCKED (not in read-only whitelist): " + path)
    url = BASE + path + ("?" + urllib.parse.urlencode(query, doseq=True) if query else "")
    with open(TOKEN_FILE) as f:
        token = f.read().strip()
    req = urllib.request.Request(url, headers={"Authorization": "Bearer " + token}, method="GET")
    return json.load(urllib.request.urlopen(req, timeout=60))


if __name__ == "__main__":
    sys.stdout.reconfigure(encoding="utf-8")
    if sys.argv[1] == "login":
        print("logged in as:", login())
    elif sys.argv[1] == "get":
        path, out = sys.argv[2], sys.argv[3]
        q = dict(a.split("=", 1) for a in sys.argv[4:])
        data = get(path, **q)
        with open(out, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False)
        print("saved", out)
