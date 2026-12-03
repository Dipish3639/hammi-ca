# hammi.ca accounts (API)

One sign-in for hammi.ca, the guest book and Hammi Chat. Pages: https://hammi.ca/account/ (hammi-ca repo,
`account/`). This server answers at **https://accounts.hammi.ca**. No dependencies; Node 18 or newer.

## Run it on ikelene
    mkdir -p /root/accounts && cd /root/accounts    # server.js, package.json, README.md here
    PORT=3220 pm2 start server.js --name accounts
    pm2 save

Cloudflare: Networking > Tunnels > ikelene > Routes > Add route > Published application:
`accounts.hammi.ca` -> `http://localhost:3220`.

## Where things are stored
Everything is in `DATA_DIR` (default `/root/accounts/data`, mode 700). Back it up.
- `accounts.json`: accounts (username, display name, scrypt password hash, linked Nookara name + encrypted
  Nookara token) and signed-in sessions (only SHA-256 hashes of the session ids).
- `.token-key`: AES-256-GCM key for the stored Nookara tokens. Without it the tokens can't be read
  (people just sign in to Nookara again in Hammi Chat).
- `.internal-key`: the guest book reads this file to ask "who is signed in?". Made on first start.
- `.admin-key`: for the curl commands below. Made on first start.

| Variable | Default | What it does |
|---|---|---|
| `PORT` / `HOST` | 3220 / 127.0.0.1 | Where it listens. |
| `DATA_DIR` | ./data | See above. |
| `SIGNUPS` | open | `closed` stops new accounts (Nookara sign-in of the OWNER still works). |
| `OWNER` | Dipish | Nookara account whose hammi.ca account is the owner (guest book moderation). The username `dipish` is kept for it. |
| `SITE_ORIGIN` | https://hammi.ca | The site. Sent as Origin to Nookara, since the Hammi Chat app's tokens are bound to it. |
| `EXTRA_ORIGINS` | none | More page origins allowed to call the API. |
| `COOKIE_DOMAIN` | hammi.ca | The `hammi_session` cookie is shared with hammi.ca and its subdomains. |
| `COOKIE_SECURE` | on | `0` only for local http tests. |
| `NOOKARA_URL` | https://nookara.cc | |

## How it works
- Session: `hammi_session` cookie, HttpOnly, Secure, SameSite=Lax, Domain=hammi.ca, 60 days. At most 20 devices per account.
- Passwords: scrypt (N=32768, r=8, p=1), 8+ characters. No email, so no reset: link Nookara as the way back in.
- Nookara: the page runs the Hammi Chat app's Nookara pop-up on https://hammi.ca and hands the token here.
  This server checks it with Nookara (`/auth/validate`) and never trusts a name from the browser.
  "Continue with Nookara" signs in to the linked account, or makes one the first time.
- Hammi Chat asks `POST /api/nookara/token` (cookie + Origin https://hammi.ca) and signs in with it. If Nookara
  refuses it, Hammi Chat calls `/api/nookara/forget` and the person signs in to Nookara once more.
- CSRF: every POST needs Origin https://hammi.ca (or www) and a JSON body. Rate limits per address and per username.
- Guest book: `POST /internal/whoami {cookie}` with header `x-internal-key`.

## Admin
    K="x-admin-key: $(cat /root/accounts/data/.admin-key)"; J='Content-Type: application/json'; U=http://127.0.0.1:3220
    curl -s -H "$K" $U/api/admin/list
    curl -s -H "$K" -H "$J" $U/api/admin/delete -d '{"username":"someone"}'
    curl -s $U/health
