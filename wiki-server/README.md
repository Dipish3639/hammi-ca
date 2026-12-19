# Hammi Wiki (API)

Pages: https://hammi.ca/wiki/ (hammi-ca repo, `wiki/`). This server answers at **https://wiki.hammi.ca**.
No dependencies; Node 18 or newer. Who you are comes from the accounts server (cookie `hammi_session`
-> `POST /internal/whoami` with the key in `/root/accounts/data/.internal-key`), so it never sees a password.

## Run it on ikelene
    mkdir -p /root/wiki && cd /root/wiki          # server.js, seed.js, package.json, README.md here
    PORT=3270 pm2 start server.js --name wiki
    pm2 save
    curl -s http://127.0.0.1:3270/health

Cloudflare: Networking > Tunnels > ikelene > Routes > Add route > Published application:
`wiki.hammi.ca` -> `http://localhost:3270`.

On the first start it writes the starter pages from `seed.js`. After that, pages only change on the site.

## Data (`DATA_DIR`, default /root/wiki/data). Back it up.
- `wiki.json`: page list (title, category, newest version, lock/delete/forward flags), recent changes, edit mode, banned usernames.
- `pages/<slug>.json`: every version of that page (text, who, when, summary, hidden flag).

| Variable | Default | What it does |
|---|---|---|
| `PORT` / `HOST` | 3270 / 127.0.0.1 | Where it listens. |
| `DATA_DIR` | ./data | See above. |
| `ACCOUNTS_URL` | http://127.0.0.1:3220 | The accounts server. |
| `ACCOUNTS_KEY_FILE` | /root/accounts/data/.internal-key | Or set `ACCOUNTS_KEY`. |
| `EXTRA_ORIGINS` | none | More page origins allowed to save (local tests). |
| `OWNER_USERNAME` | dipish | Besides the account's owner flag. |

## Rules
- Reading is open to everyone. Saving needs a hammi.ca account, `Origin: https://hammi.ca` (or www) and a JSON body.
- Saves send the version they started from (`base`); if someone saved in between, the answer is 409 `conflict` with their version.
- Limits: 60,000 characters per page, 30 edits per 10 minutes and 10 new pages per hour per account (owner unlimited), 300 requests a minute per address, 1000 versions kept per page.
- Owner (account with the owner flag): lock/unlock, delete/undelete, move (old address forwards), hide a version,
  edit mode members/owner-only, ban/unban, and "undo everything @someone did in the last N hours".

## API
    GET  /api/me  /api/pages  /api/recent?limit=&by=  /api/search?q=
    GET  /api/page/:slug  /api/page/:slug/history  /api/page/:slug/rev/:n
    POST /api/page/:slug/save {title, cat, body, summary, base}   /restore {rev}
    POST /api/page/:slug/lock {locked}  /delete  /undelete  /hide {rev, hidden}  /rename {to}     (owner)
    POST /api/owner/settings {edit}  /ban {username}  /unban {username}  /rollback {username, hours}   (owner)
