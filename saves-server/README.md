# hammi.ca saves (API)

Per-account storage for hammi.ca games and tools: CW-1 crossword (hammi.ca/crossword/) and ST-1 studio songs (hammi.ca/studio/).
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

## ST-1 songs (v2, 2026-12-18)
- Files, not the JSON doc: `DATA_DIR/st1/<account>/index.json`, `songs/<id>.json` (max 4 MB), `audio/<id>.flac` (max 80 MB, must start with `fLaC`).
- `GET /api/st1` list (songs with at/name/refs, audio ids, used, quota). `GET|PUT|DELETE /api/st1/songs/<id>`: PUT `{at, base, force, song}`;
  409 when the stored one is newer than `at`, or newer than `base` (someone else saved since). `GET|PUT /api/st1/audio/<id>` (Content-Type audio/flac).
- Recordings no song points at are deleted after `ST1_GRACE_MS` (30 min). Quota `ST1_QUOTA_MB` (1024) per account, `ST1_OWNER_QUOTA_MB` (8192) for the owner.
- Cloudflare's free plan caps one upload at 100 MB, so keep `maxAudio` under that.
- v1 kept as server.v1.js.

## HP-1 pets (2026-12-19)
- App `hp1` (8 keys, 16 KB): `GET|PUT /api/hp1/pet` holds the whole pet state for hammi.ca/pets/. Same rules as cw1.

## Traffic stats (2026-12-20)
- `stats.js`: `POST /api/stats/hit` (from /pets/ping.js on every page), `GET /api/stats` (owner only, page hammi.ca/stats/), `GET /api/stats/public` (counts only, for the Android widget).
- Data `DATA_DIR/stats/<day>.json`, days in `STATS_TZ` (America/Toronto), kept `STATS_KEEP_DAYS` (120). No addresses stored: guests are sha256(daily salt + address + browser).
