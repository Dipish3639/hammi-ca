// Starter pages, written once on the first start (when the wiki has no pages yet).
// After that the pages live in DATA_DIR and are edited on the site.
module.exports = [
{ slug: 'main-page', title: 'Hammi Wiki', cat: 'start', body: `
The manual for everything on [hammi.ca](https://hammi.ca/): games, tools, builds and the little servers that keep them running. Anyone with a [[hammi.ca accounts|hammi.ca account]] can fix a page or start a new one, and every change is kept, so nothing is ever really lost.

## Start here
- [[How to edit]]: the writing rules, in two minutes
- [[hammi.ca]]: what the site is and how it's put together
- [[hammi.ca accounts]]: one sign-in for the whole site

## Play
- [[Orbit Climb]] · [[Loose Thread]] · [[The Long Floor]] · [[CW-1 Crossword]] · [[Swipe]] · [[GameShelf]] · [[House Edge]]

## Make
- [[ST-1 Studio]] · [[Loopsprout]] · [[PL-1 Plotter]] · [[PM-1 Printer music]] · [[SL-1 Idea slots]] · [[BU-1 Budget]]

## Talk and live
- [[Hammi Chat]] · [[Pixel Wall]] · [[Hammi 24]] · [[Guest book]]

## Behind the scenes
- [[Servers]] · [[Nookara]]

> Something missing? Type a name in the search box. If no page has it yet, you can start it.
` },
{ slug: 'how-to-edit', title: 'How to edit', cat: 'start', body: `
Sign in with your [[hammi.ca accounts|hammi.ca account]], open a page and press **Edit**. Write, look at the preview, say in a few words what you changed, and press **Save**. That's it.

## Writing
\`\`\`
# Big heading     ## Smaller heading     ### Even smaller
**bold**   *italic*   \`code\`   ~~struck out~~
- a list item        1. a numbered item
> a quote
[[Orbit Climb]]                 link to a wiki page
[[Orbit Climb|the climbing game]]  same page, your own words
[a link](https://hammi.ca/)     link to a web page
![a picture](https://hammi.ca/img/studio.png)   pictures from hammi.ca
---                              a line across
\`\`\`

## Spec boxes
A spec box is the little datasheet on the right of a page. Put one \`key: value\` per line between two \`:::spec\` and \`:::\` lines:
\`\`\`
:::spec
model: CW-1
kind: browser · daily puzzle
since: 2026-12-16
:::
\`\`\`

## Tables
\`\`\`
| key | what it does |
|-----|--------------|
| M   | mute         |
\`\`\`

## A link to a page that doesn't exist yet
It shows in orange with a dashed line. Click it to start that page.

## Be nice
- Write about the projects on hammi.ca and things around them.
- No private stuff: no passwords, keys, addresses or anything about other people they wouldn't want here.
- Made a mess? Open **History** and go back to an older version. Anyone signed in can do that.
- The owner can lock a page, hide a bad version or stop an account from editing.
` },
{ slug: 'hammi-ca', title: 'hammi.ca', cat: 'site', body: `
:::spec
owner: Dipish
since: 2026-10-27
look: drawing sheet · keys · black screens
hosting: GitHub Pages + small servers
:::
hammi.ca is a personal hub: games, tools and live things made by Dipish, all on one site.

## The look
Grey drawing surface with a fine grid and rulers, black screens, keys that press, small lights and one orange accent. Inter and IBM Plex Mono for type. The **settings** key switches light, dark or auto, and orange or blue. The front page is laid out like a drawing sheet: every app is a black screen with a dimension line above it saying its number, group and kind.

## How it's built
- The pages are plain HTML, CSS and JavaScript with no build step, served from a GitHub repository.
- Things that need to remember stuff for everyone (the [[Guest book]], [[hammi.ca accounts|accounts]], [[Pixel Wall]], [[Hammi 24]], this wiki) run as small servers. See [[Servers]].
- Most apps save in your browser. Some also save to your [[hammi.ca accounts|account]].

## Groups on the front page
- **talk & live**: [[Hammi Chat]], [[Pixel Wall]], [[Hammi 24]], [[Guest book]], Hammi Wiki
- **make**: [[PL-1 Plotter]], [[PM-1 Printer music]], [[Loopsprout]], [[BU-1 Budget]], [[SL-1 Idea slots]], [[ST-1 Studio]]
- **play**: [[Orbit Climb]], [[Loose Thread]], [[GameShelf]], [[House Edge]], [[Swipe]], [[CW-1 Crossword]], [[The Long Floor]]
` },
{ slug: 'hammi-ca-accounts', title: 'hammi.ca accounts', cat: 'site', body: `
:::spec
page: hammi.ca/account/
since: 2026-12-03
sign in: username + password, or Nookara
:::
One sign-in for the whole site. Make one at [hammi.ca/account](https://hammi.ca/account/).

- Sign up with a username and password, or press **Continue with Nookara** to make one from your [[Nookara]] account.
- There's no email, so there's no password reset. Link Nookara so you always have a way back in.
- Your profile has a little key avatar (pick a colour and a mark), pronouns, a status, a bio and a link.

## What it unlocks
- [[Hammi Chat]] signs you in from your linked Nookara account, on any device.
- The [[Guest book]] signs your note with your name and a member mark.
- [[CW-1 Crossword]] and [[ST-1 Studio]] save to your account.
- [[The Long Floor]] lets you meet people on the same floor.
- [[Swipe]] finds your partner through the Friends list.
- This wiki: you need an account to edit.
` },
{ slug: 'orbit-climb', title: 'Orbit Climb', cat: 'games', body: `
:::spec
kind: browser · 3d · parkour
players: 1–2 (split screen)
since: 2026-11-22
play: hammi.ca/orbit-climb/
:::
A first-person parkour climb through three worlds before the flood catches you.

## Worlds
1. **Concrete Spire**
2. **Water World**
3. **Ember Peak**

Every layer ends with a boss, and a final boss waits at the very top.

## Moves
Wall-run, double jump and air dash. Power cells you pick up buy permanent upgrades in the **Workshop**.

## Two players
Split-screen co-op. Player 2 uses a controller. You share the flood and the bosses, and if one of you goes down you come back next to your partner after 5 seconds.

## The Locker
Pick a suit colour, a light colour, a finish (concrete, matte, metal, carbon or hazard stripes) and a helmet. You see your gloves while you climb.

## Lore
*Nobody has written this part yet. Who built the spires, and why is the water rising? Press Edit.*
` },
{ slug: 'loose-thread', title: 'Loose Thread', cat: 'games', body: `
:::spec
kind: browser · pixel art · top-down
since: 2026-11-19
play: hammi.ca/loose-thread/
:::
You have a spool of thread and no weapons. Run circles around creatures and cross your own thread to pull the loop tight and tie them up. Light four lanterns in each room to open the door, and get through one long afternoon.

Keyboard on a computer, touch controls on a phone.
` },
{ slug: 'the-long-floor', title: 'The Long Floor', cat: 'games', body: `
:::spec
kind: browser · 3d · multiplayer
since: 2026-12-17
play: hammi.ca/long-floor/
:::
A first-person game in an office that goes on forever. Every floor is built from its number, so the same number is always the same floor. Somewhere on it are three key cards and one door that wants all of them.

- Key any number into the elevator, or press **ANY**.
- Some floors break a rule: you float, the lights are out, the halls shift or everything is small.
- Two of the three key cards are usually in the rare rooms.
- Signed in with a [[hammi.ca accounts|hammi.ca account]], you meet other people on the same floor and share the key cards and the elevator.

## Good floors
*Found a strange floor? Write its number here.*
` },
{ slug: 'cw-1-crossword', title: 'CW-1 Crossword', cat: 'games', body: `
:::spec
model: CW-1
kind: browser · daily puzzle
since: 2026-12-16
play: hammi.ca/crossword/
:::
A crossword, new every day. Everyone gets the same daily grid, plus quick 7 × 7 minis and big free grids.

- Tab jumps to the next word, space turns direction.
- Check or reveal a letter, a word or the whole grid, or turn on auto check. A solve with no help is a **clean solve**.
- Timer, day streak and a copy button for your result.
- Saves in your browser, and to your [[hammi.ca accounts|account]] when you're signed in.
` },
{ slug: 'swipe', title: 'Swipe', cat: 'games', body: `
:::spec
kind: browser · 2 players
since: 2026-12-04
play: hammi.ca/swipe/
:::
Can't decide what to do tonight? Two people swipe through movies, shows, going out, staying in and games. When you both say yes to the same thing, it's a match. Sign in with your [[hammi.ca accounts|hammi.ca account]] and invite your partner from the Friends list.
` },
{ slug: 'gameshelf', title: 'GameShelf', cat: 'games', body: `
:::spec
kind: windows · launcher
version: 0.1.2
since: 2026-11-19
:::
All your games on one shelf, with big box art. Steam and Epic games show up by themselves, and when you add a folder of game files GameShelf works out which console each one is for and sets up an emulator to play it. No games are included; bring your own.

Nothing to install: unzip it anywhere and run **GameShelf.exe**.
` },
{ slug: 'house-edge', title: 'House Edge', cat: 'games', body: `
:::spec
kind: windows · 3d
status: coming soon
:::
A 3D game for Windows, played with play chips, with [[Nookara]] sign-in. The download is coming soon.
` },
{ slug: 'st-1-studio', title: 'ST-1 Studio', cat: 'music', body: `
:::spec
model: ST-1
kind: browser · music studio
since: 2026-12-17
open: hammi.ca/studio/
:::
A music studio in your browser: tracks on a timeline, regions you drag, stretch, split and loop, a piano roll for notes and a beat grid for drums. Every sound is made in the browser.

- 140 instruments in 9 groups and 17 drum kits.
- 15 effects you can stack, plus 71 presets.
- 114 loops that follow your song's key and tempo.
- Record from the mic or play with your computer keys or a MIDI keyboard.
- Export MP3, WAV, FLAC or OGG.
- Songs save to your [[hammi.ca accounts|account]] when you're signed in.

## Tips
*Got a trick? Write it here.*
` },
{ slug: 'loopsprout', title: 'Loopsprout', cat: 'music', body: `
:::spec
kind: browser · music
since: 2026-11-21
open: hammi.ca/loopsprout/
:::
Make a little loop of music. Stack layers of instruments and drums, hum a tune into your mic and it turns into notes, then hit play. Every note is locked to the key, so nothing sounds wrong. For a whole song, try [[ST-1 Studio]].
` },
{ slug: 'pl-1-plotter', title: 'PL-1 Plotter', cat: 'tools', body: `
:::spec
model: PL-1
kind: tool · pen plotter
since: 2026-11-30
open: hammi.ca/plotter/
:::
Line drawings the way a pen plotter would make them. Pick a program, turn four knobs and press **Plot**.

## Programs
Harmonograph, flow field, contour map, ridgelines with a sun, gear curves and photo lines.

## Files for real plotters
SVG with one layer per pen, G-code and HPGL.
` },
{ slug: 'pm-1-printer-music', title: 'PM-1 Printer music', cat: 'tools', body: `
:::spec
model: PM-1
kind: tool · 3d printer
since: 2026-12-03
open: hammi.ca/pm-1/
:::
Drop in an MP3 or MIDI file and PM-1 writes G-code that plays it on your 3D printer's stepper motors. The tune comes out of the X axis, with a bass line on Y and a middle part on Z if you want them.

Printer keys for Ender 3 / 3 S1 / 5, Prusa MK3S+ / MK4 / MINI+, Bambu A1 and X1/P1, Voron 2.4, and generic Marlin, Klipper and CoreXY.

> Keep a hand near the power switch the first time you run one.

## Songs that sound good
*Tried one on a real printer? Write it here.*
` },
{ slug: 'sl-1-idea-slots', title: 'SL-1 Idea slots', cat: 'tools', body: `
:::spec
model: SL-1
kind: browser · game ideas
since: 2026-12-09
open: hammi.ca/vibed-slots/
:::
Pull the lever and three wheels stop on a game genre, a mechanic and a random word. Hold a wheel to keep it and spin the others.
` },
{ slug: 'bu-1-budget', title: 'BU-1 Budget', cat: 'tools', body: `
:::spec
model: BU-1
kind: tool · money
since: 2026-12-03
open: hammi.ca/bu-1/
:::
Type in your salary and BU-1 works out your take-home pay in Alberta after CPP, EI and taxes, then builds a monthly budget around where and who you live with, and a plan for getting comfortable. Every line starts at a rough 2026 Alberta cost you can type over.
` },
{ slug: 'hammi-chat', title: 'Hammi Chat', cat: 'tools', body: `
:::spec
kind: browser · chat
since: 2026-11-26
open: hammi.ca/chat/
:::
A chat app for Ember servers, made on hammi.ca. Sign in with [[Nookara]] (or your [[hammi.ca accounts|hammi.ca account]] with Nookara linked) to talk in your servers and send direct messages.

## Big releases
- **0.7**: friends and DMs across homeservers
- **0.8**: plugin pages, bot forms and link cards
- **0.9**: a new layout with a server rail and member list
- **0.10**: friends page, discover, emoji and GIF picker, install as an app
- **0.11**: custom stickers
` },
{ slug: 'pixel-wall', title: 'Pixel Wall', cat: 'tools', body: `
:::spec
kind: live · multiplayer
size: 128 × 64
since: 2026-10-27
open: wall.hammi.ca
:::
One shared canvas anyone can paint on. Every pixel costs a [[Nookara]] credit (in-platform credits, not real money). Your pixels stay for everyone to see. The front page shows the real wall, live.

16 colours plus black.
` },
{ slug: 'hammi-24', title: 'Hammi 24', cat: 'tools', body: `
:::spec
kind: live · race
since: 2026-10-28
watch: race.hammi.ca
:::
A 24-hour endurance race that runs in real time. Every car has its own AI driver with its own thoughts and strategy for tyres, fuel and driver swaps. Sign in with [[Nookara]] to enter a team in the break between races.
` },
{ slug: 'guest-book', title: 'Guest book', cat: 'site', body: `
:::spec
page: hammi.ca/guestbook/
since: 2026-11-27
:::
Leave your name, where you're from and a short note. Every signature gets a number. Signed in with a [[hammi.ca accounts|hammi.ca account]], your note gets a member mark.
` },
{ slug: 'servers', title: 'Servers', cat: 'server', body: `
The pages of [[hammi.ca]] are static files. Anything that has to remember things for everyone runs as a small Node server on a little always-on Linux box called **ikelene**.

- Nothing on the box is open to the internet. Each server is reached through a Cloudflare tunnel, one hostname per server.
- Every server is a single file with no dependencies, kept running by pm2.
- Who you are always comes from the accounts server, so the other servers never see a password.

## What runs there
| hostname | what |
|----------|------|
| wall.hammi.ca | [[Pixel Wall]] |
| race.hammi.ca | [[Hammi 24]] |
| guestbook.hammi.ca | [[Guest book]] |
| accounts.hammi.ca | [[hammi.ca accounts]] |
| saves.hammi.ca | account saves for [[CW-1 Crossword]] and [[ST-1 Studio]] |
| wiki.hammi.ca | this wiki |

> Keep this page about how things fit together. No addresses, keys or passwords here.
` },
{ slug: 'nookara', title: 'Nookara', cat: 'misc', body: `
Nookara (it used to be called Velora) is the platform behind [[Hammi Chat]], [[Pixel Wall]] credits and [[Hammi 24]] teams. You can link a Nookara account to your [[hammi.ca accounts|hammi.ca account]]. Nookara credits only work inside the platform; they aren't real money.
` },
];
