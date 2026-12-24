# hammi.ca handoff

Written 2026-12-09. Read this before changing anything in this repo. It covers what the site is, where things live, what changed and why, how to deploy, what is still open, and the traps that have bitten before.

This repo is **public**. Never commit secrets, keys, passwords, admin keys or tokens here, and keep server source code off `main` (see "Backends" below).

---

## 1. What the site is

hammi.ca is Jakob's personal hub: a home page that points to the apps, tools and games he has made, plus a short news log. It is a static site served by GitHub Pages from the root of `main`, with the domain on Cloudflare.

The focus (since 2026-12-03) is **apps and tools first**. Games are equal citizens, not the main thing, and the news log sits below the tiles.

**Look:** a Teenage Engineering-inspired "drawing sheet". Grey grid surface with rulers and crosses, black screens, black/grey/orange keycaps that press, small LEDs, Inter 300 + IBM Plex Mono, orange accent `#ff5a1f`. Light, dark and auto theme, plus orange or blue accent, set in a settings sheet and stored in `localStorage` (`hammi-theme`, `hammi-accent`, `hammi-ticker`). Every tool page shares `hammi-theme`/`hammi-accent`, so they all follow the hub's setting.

**Hub layout ("I. Drawing sheet", live since 2026-12-03, commit `06125fe`):** a 12-column grid of 64px rows. Each app, tool or game is a black screen (`<a class="cell sN">`, where `sN` is its column span) with its name and key on the picture and a dimension line above it (number, group, kind). The groups are **talk & live**, **make** and **play**. The "now" cell holds the clock and the 5 newest log posts, built by JS from `#news`. The full log, status and about are below in `.lower`. The Pixel Wall tile shows the real, live wall.

**Style rules Jakob has set (don't break them):**
- Flat, quiet, realistic-feeling buttons, subtle animation.
- No toyish, cartoony or "AI vibe-coded" looks: no bounces, coloured squares, rounded cards, glow, scanlines or pixel fonts.
- No fake device skeuomorphism either: no frames, screws, glass or metal.
- No poker or casino imagery (cards, chips, dice, suits). Keep `img/house-edge.png` off the hub.
- No arcade gimmicks (Player 1, hi-score, insert coin, timers).

## 2. What lives where

### Pages in this repo

| Path | What it is |
|---|---|
| `index.html` | The hub. One file, inline CSS and JS. |
| `chat/` | **Hammi Chat**, Jakob's own from-scratch client for the Ember chat protocol (v0.6.1). `index.html`, `app.js`, `app.css`, `e2ee.js` (own encrypted-DM implementation). Signs in with Nookara or a hammi.ca account. Demo at `/chat/?demo`. Never call it "Ember client". |
| `account/` | hammi.ca accounts: sign up / sign in / Continue with Nookara / link an existing Nookara account, profiles at `/account/?u=name`, friends. `hammi-account.js` exposes `window.HammiAccount` and is loaded by the hub, chat, guest book and swipe. Talks to `accounts.hammi.ca`. |
| `guestbook/` | Guest book page. Talks to `guestbook.hammi.ca`. Signed-in hammi.ca accounts sign as themselves. |
| `swipe/` | Swipe to Pick: two people swipe on movies, TV, going out, staying in and games to find a match. Sign in with a hammi.ca account and pick a friend as partner. Talks to `swipe.hammi.ca` (a Cloudflare Worker, source not in this repo). |
| `plotter/` | **PL-1**, a pen plotter in the browser: six programs, knobs, live plotting with motor sound, SVG/PNG/G-code/HPGL export. |
| `pm-1/` | **PM-1** printer music: MP3 or MIDI in, G-code out that plays the song on a 3D printer's stepper motors. Never run on a real printer. |
| `studio/` | **ST-1 Studio**, a multitrack music studio (Soundtrap-style layout): tracks + timeline, piano roll / drum grid, 140 synthesized instruments in 9 groups (`js/synth.js`: `add()` list, loudness table `NORM` + post-drive `OUT`, measured as max 300 ms weighted RMS over C3/C4/C5 at velocity 0.8, target -19.8 dB) with a find box in the sound tab, 17 kits (`KITS`, kit `vol`/`crush`/`drive`/`hp`), 15 effects with 71 presets (`FX_PRE_GROUPS` in app.js, incl. a Tame Impala vibe group), 114 loops (`js/loops.js`, follow key + tempo), mic + MIDI recording, export window (MP3 via vendored lamejs in `js/vendor/` LGPL, WAV 16/24, own FLAC encoder, OGG Opus via WebCodecs; encoders in worker `js/enc.js`; whole song or loop range), a piano roll FITS glow (`analyze()` in app.js: key + chord per bar from the other parts; sprout and ideas tabs were removed 2026-12-17 at Jakob's request, code in git at f5d256e), and **live mic monitoring** (`MIC` in app.js: one shared mic stream; headphones button on audio tracks routes the mic into that track's strip so its effects are heard live; recording taps the dry mic; sound tab on audio tracks = mic panel with input picker, level, live presets; feedback guard turns monitor off on sustained full-scale input)), and **fades** (region `fi`/`fo` in beats with corner handles; per-track volume line `t.auto` [{b,v}] on a strip `auto` gain between pan and vol, scheduled as joined ramps in `scheduleRange`, so it also renders in the WAV), and **region volume** (right-click menu slider, `c.gain` 0-2 on a per-region gain node kept on the strip, `s.cv`, so it changes live), and **chord keys** (keys tab `#k-chord` sets track `t.chord` = ''/tri/7/sus/add9/pow; `chordOf()` in `noteOn` turns one key, typed or MIDI, into a diatonic chord. Only the keys tab: an auto chords part maker and a piano-roll chord pen were removed 2026-12-18 at Jakob's request, code in git at 30a1f76). Transport loop = `P.loop` {s,e,on} in beats: drag the ruler's top strip, or `loopMenu()` (▾ `#t-loopm`, right-click on LOOP or the ruler) for presets, exact start/length, selected region, whole song; length label drawn in the ruler. Piano roll `#nclen` has custom… (`partLenModal`). Songs live in the browser's IndexedDB (`hammi-st1`), and when signed in to a hammi.ca account they also sync to **saves.hammi.ca `/api/st1`** (cloud block in app.js: `CL`, `cloudStart`, `pushSong`/`pullSong`; recordings go up as FLAC by their audio id; `st1-synced` in localStorage holds the account time each song last matched, sent as `base` so a save from another device gets a 409 and a keep-this/open-other choice). Server code lives with the saves server, not in this repo. |
| `bu-1/` | **BU-1** budget: enter a salary, get take-home pay, a budget and a plan. Alberta + federal tax only. `js/tax.js` holds the 2026 tax figures and needs updating each January. |
| `pcb/` | PCB designer test build (schematic, board, autorouter, DRC, Gerber export, 3D, Build mode with Arduino firmware). **Unlinked on purpose** and `noindex`. Only link it from the hub when Jakob says so. |
| `loopsprout/` | Loopsprout, a browser music maker (single HTML file; source on Jakob's PC). |
| `orbit-climb/` | Orbit Climb, a first-person 3D parkour game (three.js 0.128 from jsdelivr; single HTML file, source on Jakob's PC). |
| `loose-thread/` | Loose Thread, a top-down loop-and-cinch browser game. Jakob makes the art from an art kit. |
| `music/`, `printer-music/`, `budget/` | Redirect pages only, to `/loopsprout/`, `/pm-1/` and `/bu-1/`. Keep them so old links work. |
| `img/` | Tile/post images and `img/logo/` (outline pill-H logo, favicons, app icons). |
| `CNAME` | `hammi.ca`, tells GitHub Pages which domain to serve. |
| `.nojekyll` | Serve files as they are. |
| `README.md` | **Out of date**: it still describes the House Edge-style arcade front page. Trust this file instead. |

### Things linked from the hub that live elsewhere

| Thing | Where |
|---|---|
| Pixel Wall | `wall.hammi.ca`, Node app on ikelene (port 3100). 128×64 shared canvas, pixels bought with Nookara credits. |
| Hammi 24 race | `race.hammi.ca`, Node app on ikelene (port 3200). Simulated 24h endurance race with AI cars. |
| GameShelf for Windows | GitHub release asset `gameshelf-win-0.1.2` on this repo (zip is too big for the repo). |
| Saltwater for Windows | Page at `/saltwater/`, zip is the GitHub release asset `saltwater-win-1.1.0` on this repo (too big for the repo). Friends meet through a relay at `wss://saltwater.hammi.ca` (ikelene, pm2 `saltwater-relay`, port 3290). New version: new release, then change the link, size, version and SHA-256 on the page, the tile and the log post. |
| House Edge | Windows 3D game. Tile says "coming soon"; the download is not up yet. Server at `houseedge.hammi.ca`. |

### Backends (all on ikelene, none of their code on `main`)

ikelene is an always-on Debian container reached only through Tailscale. It has no open ports. Everything public goes through the Cloudflare tunnel "ikelene", with one route per hostname. Services run under pm2.

| Hostname | pm2 name | Port |
|---|---|---|
| wall.hammi.ca | pixel-wall | 3100 |
| race.hammi.ca | hammi-24 | 3200 |
| guestbook.hammi.ca | guestbook | 3210 |
| accounts.hammi.ca | accounts | 3220 |
| houseedge.hammi.ca | (systemd + Caddy) | 80 |

`swipe.hammi.ca` is different: a Cloudflare Worker + Durable Object deployed with wrangler from Jakob's PC.

Server source copies are kept in the project's shared files and on side branches (for example `claude/project-thread-2ywxl9` for the guest book, `claude/project-thread-rhs2nj` for accounts). Keep them off `main`, because this repo is the public website.

## 3. History: every change and why

### Oct 2026: first page and Projects
- **2026-10-26** `be79b5f` First front page: a playable tone pond, then real water that reacts to the pointer, blurred as the background (`5deda51`, `b4ab1cb`, `c88a04e`). CNAME created and recreated while Pages was being set up.
- `492401a` Added a Projects section with the 3DS games and `clip.mp3`; `3050f21` replaced them with House Edge the same day. The 3DS games and `clip.mp3` were **removed on purpose**; don't bring them back.
- **2026-10-27** `4a55b6b` Pixel Wall added to the games list after it went live.

### Late Oct to early Nov: the arcade era (PRs #1 to #10)
- **#1** (10-29) Retro arcade redesign. This removed the pond ripples.
- **#2** (10-30) Restyled after the House Edge logo; it added poker/casino items. **#3** took the poker things straight back out: Jakob does not want cards, chips, dice or suits on the site.
- **#4** (10-31) Velora renamed to **Nookara** across the site, because the platform itself was renamed and moved to `nookara.cc`.
- **2026-11-05**, one afternoon of iterations: **#5** 2010 Web 2.0 layout, **#6** made it dark with glow and animation (Jakob liked this), **#7** 90s arcade, **#8** kept the arcade *look* but dropped the gimmicks (Player 1, hi-score, insert coin and so on), **#9** desaturated, **#10** brought full colour back in a single synthwave pink/purple/cyan theme.

### Nov 2026: games added
- **#11** (11-19) GameShelf for Windows 0.1.2 (an Electron launcher). The 158 MB zip went up as a release asset using a temporary Actions workflow. An Android listing was dropped in favour of this.
- **#12**, **#13** (11-19/20) Loose Thread at `/loose-thread/`, then a fix for a sealed start room in the Five O'Clock level.
- **#14**, **#15** (11-22) Loopsprout, first at `/music/`, then moved to `/loopsprout/` with `/music/` as a redirect.
- **#16** to **#20** (11-22) Orbit Climb added, then three worlds and a final boss, controller support, sound, and 2-player split-screen co-op.
- After 11-25 Jakob asked for **no more PRs**: changes go straight to `main`.

### Late Nov: Hammi Chat and the TE restyle
- **11-25** `a5e11ec` Hammi Chat added at `/chat/` (first CRT look), then `082b426` encrypted DMs, message signing, custom emoji, mentions and presence, plus resilience fixes for Nookara outages (`274383d`, `80b4c85`).
- **11-26** `f87d72e` Chat calmed to a Plex terminal look, because Jakob found the CRT look toyish. `0efe825` Hammi Chat 0.3 restyled with a Teenage Engineering feel (TE orange, light/dark, settings). Then 0.4 (attachments, GIF search, in-app windows), file links versioned so fixes load at once (`7523d80`), and 0.5 (profiles).
- **11-26** `6b391f0` Hammi Chat put on the front page. `19cb587` new outline-H logo as favicon and header icon.
- **11-26** `dca29ba` **Whole site restyled to match Hammi Chat** (TE look). Pixel title, stars, CRT, aurora and badges removed. The arcade notes above are history now.
- **11-26** `2a572e9` Site turned into a **hub** after Jakob asked for a more unique layout that was "less focused on the games": he picked the "Feed" mockup (keys column, news log in the middle, side screens).
- **11-26/28** `6c1d12e`, `5913a50` Guest book page, key, log post and latest-note screen.
- **11-27** `f8ad227` Orbit Climb "Locker" (suit colours, finish, helmet, first-person gloves).
- **11-28** `f60a760` Songbook test build, then `c8a0490` **removed** the same day at Jakob's request (restorable from `f60a760`, but don't re-add unless asked).
- **11-28** `a65ef90`, `0cca3ef` PCB designer test build at `/pcb/`, unlinked, then Build mode.
- **11-28** `c6784b4` Hub Pixel Wall screen now shows the real wall (fetches `/api/canvas`, polls `/api/changes` every 3 s; the wall server got CORS for hammi.ca).
- **11-28** `075cf87` **LED Wall removed** from the hub (key, dot scroller, footer link, about mention) at Jakob's request. The LED panel itself is untouched; just don't re-add it to the site.
- **11-28** `00588b7` Chat fix for the DM PIN unlock.

### Dec 2026: tools and accounts
- **12-01** `417b11e` PL-1 plotter. `797b0bb` Hammi Chat 0.6 on Ember protocol v2.
- **12-03** `924d760`, `e34863b`, `53e9223` PM-1 printer music, moved to `/pm-1/`, then better note finding after Jakob said his MP3 didn't sound like the song.
- **12-03** `c32e972`, `1ab7230`, `162a15d` hammi.ca accounts (own accounts, link an existing Nookara account; chat and guest book sign in from it).
- **12-03** `f98ce6d` Hub reworked to **apps and tools first**: tiles in three groups, log moved below and made compact (no pictures, 4 newest until "Older posts"). Jakob said the log should not be the main thing.
- **12-03** `06125fe` Jakob asked for "more unique" and picked the **Drawing sheet** mockup over Sampler and Index. This is the current layout.
- **12-03** `00711b4`, `ff31a4e` BU-1 budget, then roommates.
- **12-03** `6bc69fe`, `a5dbf76` Account customisation (key-colour + mark avatars, pronouns, status, public profiles, theme synced to the account) and owner-only extras.
- **12-04** `47e616d`, `b1ad44f` Swipe added as hub tile 13, then sign-in with hammi.ca accounts and friends on the account page.
- **12-17** ST-1 Studio at `/studio/`, hub tile 17 and a log post.
- **12-04** `9fca64c` LV-1 web added, then `3be9772` **removed** the same day at Jakob's request, along with its sync Worker and `lv.hammi.ca`. Don't re-add it.

## 4. How to deploy

### This site
1. Commit and **push straight to `main`**. Jakob's rule: no PRs. Then tell him what changed.
2. GitHub Pages publishes in 1 to 2 minutes. Hard refresh to see it.
3. Cloudflare caches static files for about **4 hours** (the zone's browser cache TTL overrides the origin). When you change a CSS or JS file, **bump its `?v=`** in the HTML that loads it (for example `app.css?v=0.6.1`, `pm.css?v=2`, `hammi-account.js?v=3`). Otherwise visitors keep the old file.
4. No build step anywhere. Test locally with `python3 -m http.server 8000`.

### Adding a new app, tool or game
- Add a **tile** (`<a class="cell sN" ...>` in the right group, keep the numbering and the 12-column rows filled) **and** a **log post** (`<article class="post" id="...">` at the top of `#news`). The "now" cell picks up the newest posts by itself.
- Put the tile image in `img/`.
- Give the page the shared theme: read `hammi-theme`/`hammi-accent` from `localStorage`.
- If you move a page, leave a redirect page at the old path.

### Big downloads
Files over GitHub's size limit go up as **release assets**. There is no MCP tool to create a release, so the trick used for GameShelf was: push the file in split parts to a side branch, run a temporary Actions workflow that joins them and runs `gh release create`, then delete the workflow and the side branch.

### Backends on ikelene
- The cloud sandbox has no SSH or Tailscale and cannot reach `*.hammi.ca`. Deploy from **Jakob's PC**: either Jakob runs `scp`, or a Remote Control session on the PC does it.
- The PC's safety check blocks `scp`/`ssh` writes until Jakob approves in the thread. A plain "yes" in chat has not always been enough; asking the RC session to switch to Ask permissions has worked.
- Before replacing a server file, keep a dated `.bak-...` copy next to it.
- UI files: copy to the app's `public/`, then hard refresh. `server.js` changes need `pm2 restart <name>`. Don't use `--update-env` from a bare ssh shell: it wipes env vars like `OWNER` and `ADMIN_KEY`.
- New hostname: add a route in the Cloudflare dashboard (Networking > Tunnels > ikelene > Routes > Add route > Published application), pointing at `http://localhost:<port>`. The tunnel is dashboard-managed (no `config.yml`). Jakob's PC has a separate tunnel for his own services; don't touch it for ikelene work.
- Pick a free port: 3100, 3200, 3210 and 3220 are taken.

## 5. Open to-dos

1. **Test a real payment** from a non-owner Nookara account (Pixel Wall packs; the Nookara app login + checkout cart went live 2026-11-05 and still needs a real purchase test).
2. **pm2 restarts**: look into why `pixel-wall` and `hammi-24` restart now and then.
3. **House Edge download** and the **lowhorn** game still need to go on the site. Both builds are on Jakob's PC.
4. **House Edge server**: optional deploy of the renamed server code (commit `f1622fc` in the private House Edge repo).
5. **Untested real-world paths**: Continue with Nookara / linking on accounts, Nookara sign-in on the guest book (switched off until a Nookara app id is set), Swipe's real TMDB lookups, PM-1 and PL-1 G-code on real machines, PCB Gerbers never fab-ordered.
6. **BU-1** tax figures need updating each January; other provinces aren't built.
7. **PCB designer**: link it from the hub only when Jakob asks. Not done: manual trace drawing, ground pour, bottom-side parts, per-net trace widths.
8. **README.md** is stale and could be replaced with a short pointer to this file.

## 6. Traps

- **Velora is now Nookara** (since 2026-10-31), at `https://nookara.cc`. Any "Velora" name, link or API URL is wrong and may break. Servers read `NOOKARA_URL`; the old `VELORA_URL` is ignored.
- **`dipish.ikelene.net` is dead.** Use hammi.ca hostnames (House Edge is on `houseedge.hammi.ca`).
- **The cloud sandbox can't reach `*.hammi.ca`**: the proxy blocks it. You can't check the live backends from there; ask for a check from the PC.
- **jsdelivr is blocked in the cloud sandbox.** Orbit Climb and chat load from it. To test Orbit Climb, get three@0.128 with `npm pack` and serve it with a Playwright route. The PCB 3D tab uses cdnjs.
- **CSP**: the main site has **no** CSP. Pixel Wall (`wall.hammi.ca`) has a **strict** CSP, so it self-hosts its fonts and can't load third-party scripts. Its CSS is also cached by Cloudflare: bump `styles.css?v=` there too.
- **Cloudflare cache**: forgetting to bump `?v=` makes a fix look like it didn't ship.
- **Don't re-add removed things**: LED Wall on the hub, Songbook, LV-1, Liftoff trivia (scrapped), the 3DS games, `clip.mp3`, the GitHub footer link, pond ripples, poker/casino imagery, arcade gimmicks.
- **New app = tile + log post.** Doing only one leaves the hub out of step.
- **Keep server code off `main`.** This repo is the public website; server folders live on side branches and in project files.
- **Port 3200 is hammi-24**, not the guest book (3210). Easy to mix up.
- **Ports are fixed in the Cloudflare routes.** Changing a service's port means changing its route too.
- **The hub's "now" cell and Pixel Wall tile depend on outside APIs.** If `guestbook.hammi.ca` or `wall.hammi.ca` is down, those screens stay empty; that isn't a site bug.
- **Never paste private keys, passwords or admin keys into chat or into this repo.**
