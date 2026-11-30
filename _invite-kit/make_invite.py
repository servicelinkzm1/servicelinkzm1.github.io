#!/usr/bin/env python3
"""ServiceLink passcode wedding invitation generator.

Usage:
  python3 make_invite.py EVENT.json GUESTS.csv [--out DIR] [--slug SLUG]

EVENT.json  wedding details (see example-event.json).
GUESTS.csv  columns: name, greet, party, table, seats, wa, code
            Only "name" is required. Leave "code" blank to create a new code.
            To keep the codes guests already have, feed back the code sheet
            from the last run (it has the same columns).

Writes:
  DIR/site/invites/<slug>/index.html   the page to publish
  DIR/private/<slug>-codes.csv         code sheet, for the couple only
  DIR/private/<slug>-messages.txt      one WhatsApp message per guest

NEVER publish the private folder. The website repository is public.
"""
import argparse, base64, csv, hashlib, json, os, re, secrets, sys
from cryptography.hazmat.primitives.ciphers.aead import AESGCM

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = "https://servicelinkzm.com"
ALPHA = "ABCDEFGHJKMNPQRSTUVWXYZ23456789"   # no 0/O, 1/I/L
TITLES = {"MR", "MRS", "MS", "MISS", "DR", "PASTOR", "REV", "ELDER", "PROF", "HON", "BISHOP", "THE", "AND", "FAMILY"}
ITER = 150_000

b64 = lambda b: base64.b64encode(b).decode()


def norm(code):
    return re.sub(r"[^A-Z0-9]", "", str(code).upper())


def prefix_for(name):
    words = [w for w in re.findall(r"[A-Za-z]+", name) if w.upper() not in TITLES]
    w = (words[-1] if words else "GST").upper()
    return (w + "XXX")[:3]


def new_code(name, used):
    while True:
        body = "".join(secrets.choice(ALPHA) for _ in range(8))
        code = f"{prefix_for(name)}-{body[:4]}-{body[4:]}"
        if norm(code) not in used:
            return code


def seal(key, obj):
    iv = secrets.token_bytes(12)
    ct = AESGCM(key).encrypt(iv, json.dumps(obj, ensure_ascii=False).encode(), None)
    return {"iv": b64(iv), "ct": b64(ct)}


def wa_number(n):
    d = re.sub(r"\D", "", str(n or ""))
    if d.startswith("0"):
        d = "260" + d[1:]
    return d


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("event")
    ap.add_argument("guests")
    ap.add_argument("--out", default=".")
    ap.add_argument("--slug")
    a = ap.parse_args()

    ev = json.load(open(a.event, encoding="utf-8"))
    ev["wa"] = wa_number(ev.get("wa"))
    if not ev["wa"]:
        sys.exit("event.json needs a WhatsApp number in \"wa\"")
    for k in ("a", "b", "date", "time", "venue"):
        if not ev.get(k):
            sys.exit(f"event.json is missing \"{k}\"")

    rows = list(csv.DictReader(open(a.guests, encoding="utf-8-sig")))
    rows = [{(k or "").strip().lower(): (v or "").strip() for k, v in r.items()} for r in rows]
    rows = [r for r in rows if r.get("name")]
    if not rows:
        sys.exit("No guests found. The CSV needs a 'name' column.")

    slug = a.slug or "{}-{}-{}".format(
        re.sub(r"[^a-z]", "", ev["a"].lower())[:12], re.sub(r"[^a-z]", "", ev["b"].lower())[:12],
        "".join(secrets.choice("abcdefghjkmnpqrstuvwxyz23456789") for _ in range(6)))
    salt = secrets.token_bytes(16)
    event_key = AESGCM.generate_key(256)
    data = {"id": secrets.token_hex(6), "salt": b64(salt), "iter": ITER,
            "event": seal(event_key, ev), "guests": {}}

    used, out_rows = set(), []
    for r in rows:
        code = r.get("code") or new_code(r["name"], used)
        n = norm(code)
        if n in used:
            sys.exit(f"Duplicate code {code}")
        used.add(n)
        party = int(re.sub(r"\D", "", r.get("party") or "1") or 1)
        g = {"name": r["name"], "greet": r.get("greet") or r["name"], "party": party,
             "table": r.get("table", ""), "seats": r.get("seats", ""),
             "ref": code[:3] + "-" + code[-4:]}
        if r.get("wa"):
            g["wa"] = wa_number(r["wa"])
        key = hashlib.pbkdf2_hmac("sha256", n.encode(), salt, ITER, 32)
        lid = hashlib.sha256(f"lookup:{data['salt']}:{n}".encode()).hexdigest()[:32]
        data["guests"][lid] = seal(key, {"k": b64(event_key), "g": g})
        out_rows.append({**r, "party": party, "code": code})

    initials = f"{ev['a'][0]} &amp; {ev['b'][0]}"
    html = open(os.path.join(HERE, "template.html"), encoding="utf-8").read()
    html = (html.replace('"__INVITE_DATA__"', json.dumps(data, separators=(",", ":")))
                .replace("__TITLE__", "You are invited · " + f"{ev['a'][0]} & {ev['b'][0]}".replace("&", "&amp;"))
                .replace("__INITIALS__", initials))

    page_dir = os.path.join(a.out, "site", "invites", slug)
    priv = os.path.join(a.out, "private")
    os.makedirs(page_dir, exist_ok=True)
    os.makedirs(priv, exist_ok=True)
    open(os.path.join(page_dir, "index.html"), "w", encoding="utf-8").write(html)

    url = f"{SITE}/invites/{slug}/"
    from datetime import date
    d = date.fromisoformat(ev["date"])
    when = f"{d.strftime('%A')}, {d.day} {d.strftime('%B %Y')} at {ev['time']} hrs"
    msgs = []
    with open(os.path.join(priv, f"{slug}-codes.csv"), "w", newline="", encoding="utf-8") as f:
        cols = ["name", "greet", "party", "table", "seats", "wa", "code", "link", "message"]
        w = csv.DictWriter(f, fieldnames=cols, extrasaction="ignore")
        w.writeheader()
        for r in out_rows:
            link = f"{url}#code={r['code']}"
            msg = (f"Dear {r.get('greet') or r['name']},\n\n"
                   f"You are warmly invited to the wedding of {ev['a']} & {ev['b']} on {when}.\n\n"
                   f"Open your personal invitation here:\n{link}\n\n"
                   f"Your private code: {r['code']}\n"
                   f"(Please keep it to yourself. It opens your invitation only.)")
            msgs.append(f"===== {r['name']} =====\n{msg}\n")
            w.writerow({**r, "link": link, "message": msg})
    open(os.path.join(priv, f"{slug}-messages.txt"), "w", encoding="utf-8").write("\n".join(msgs))

    print(json.dumps({"slug": slug, "url": url, "guests": len(out_rows),
                      "page": page_dir, "codes": os.path.join(priv, f"{slug}-codes.csv")}, indent=1))


if __name__ == "__main__":
    main()
