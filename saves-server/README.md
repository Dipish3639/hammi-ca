# hammi.ca saves (API)

Per-account storage for hammi.ca games and tools. First user: CW-1 crossword (hammi.ca/crossword/).
Answers at **https://saves.hammi.ca**. No dependencies; Node 18 or newer.

## Run it on ikelene
    mkdir -p /root/saves && cd /root/saves      # server.js, package.json, README.md here
    PORT=3240 pm2 start server.js --name saves
    pm2 save

Cloudflare: Networking > Tunnels > ikelene > Routes > Add route > Published application:
`saves.hammi.ca` -> `http://localhost:3240`.

## How it works
- Sign-in: the `hammi_session` cookie (Domain=hammi.ca) is passed to the accounts server's
  `/internal/whoami` with the key in `/root/accounts/data/.internal-key` (same as the guest book).
- `GET /api/cw1` lists keys and times (`?data=1` with values). `GET /api/cw1/<key>` one value.
  `PUT /api/cw1/<key>` `{data, at}` stores it; an older `at` than the stored one gets 409 + the stored value.
- PUT needs Origin https://hammi.ca (or www) and a JSON body. 240 requests a minute per address.
- Data: `DATA_DIR` (default ./data), one JSON file per account. CW-1 keeps up to 400 keys of 16 KB.

| Variable | Default |
|---|---|
| `PORT` / `HOST` | 3240 / 127.0.0.1 |
| `DATA_DIR` | ./data |
| `ACCOUNTS_URL` | http://127.0.0.1:3220 |
| `ACCOUNTS_KEY_FILE` | /root/accounts/data/.internal-key |
| `EXTRA_ORIGINS` | none |
