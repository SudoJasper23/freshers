# Freshers (web)

The browser version of Freshers: an open-world UK uni life game by DEGESH. Three.js + Vite, no game engine install.

## Play / develop
```
npm install
npm run dev      # local dev server with hot reload
npm run build    # production build into dist/
```
Deploy: upload `dist/` to Vercel (`npx vercel deploy --prod` from inside `dist`).

## Online players (optional)
1. Create a free project at https://supabase.com (Realtime is on by default).
2. Project Settings > API: copy the **Project URL** and the **anon public** key.
3. Create `dist/config.json` (or `public/config.json` before building):
   `{ "supabaseUrl": "https://xxxx.supabase.co", "supabaseAnonKey": "eyJ..." }`
Without it the game runs single-player and shows "Offline".

## v3.3 London edition
- Everything is London now: Peckham Social, Notting Hill Yard, Southall Palace, Soho Jazz Cellar, Pie & Mash, Chinatown Wok, black cabs, red phone boxes, Belisha beacons, street signs.
- Skyline (`src/london.js`): the Thames, Big Ben, the London Eye, St Paul's, the Gherkin, the Shard, Tower Bridge. The big map shows the river, districts and road names.
- Tube: Ealing Broadway, Shepherd's Bush and White City. Buy an Oyster card (£5) and touch in (£2.80).
- Student houses (brick terraces) instead of halls.
- SU elections every term: stand for Course Rep, Ents Officer or SU President, put up posters, give a hustings speech, ask people for their vote, vote on election day. Winners get perks.
- Accounts are compulsory: create an account with a unique username (or sign in) before playing. Needs `supabase_v33.sql` (the `profiles` table). If the servers can't be reached, players can carry on offline.

## v3.4
- Sign up with your email + a username + password; sign in later with your username or your email. "Forgot password?" sends a reset link. Signed in but no username yet? You're asked to pick one (or switch account). Needs `supabase_v34.sql` (adds `login_email`, which only returns an email when the password is right).
- Marble Arch (`src/marblearch.js`): central London, reached by Tube (Marble Arch ⊖) or a cab (£38). Marble Arch on its plaza, Oxford Street, Bayswater Road, Park Lane, Edgware Road, Hyde Park, Speakers' Corner, the Serpentine, traffic and shoppers. New places: Edgware Road Grill, Arch Cinema, Oxford St Department Store (shop / retail shifts), The Arch Hotel (concierge shifts £90, afternoon tea), Hyde Park Café, Serpentine Boathouse.
- Sitting fixed: tap any chair, sofa, bench or bed and you always get there (even past furniture), the camera zooms in on you, and the tutorial hides. Beds: lie down, then Sleep / Nap from the bar; sleeping fades to "Zzz" and you wake up in bed.

## v3.5 transport
- `src/transit.js`: the 207 bus runs a timetable (campus → Shepherd's Bush → White City → back). Tap the bus or the prompt at the stop, touch in (£1.75), ride on the top deck (the bus goes see-through so you can see yourself), ring the bell 🔔 to get off at the next stop, or get off while it's stopped. Bus Stop menu shows when the next 207 is due.
- Ealing Broadway: the Central line train pulls into Platform 1, waits, and leaves on a timetable. Buy a Tube ticket and, if the train isn't in, you wait on the platform until it arrives. Countdown boards (orange dot-matrix) at the station, every bus stop and every Tube entrance.
- Lecture Theatre 1: every empty seat can be tapped. Sit down while a lecture is on (after registering) and the lecture starts from that seat; otherwise you just sit.

## v3.6 front page + Freshers Apply
- New front page (`ui.landing`): the pitch on the left, sign-in on the right, a slow flyover of London behind. Shows how many students have enrolled. Share button. Open Graph tags + `public/og.png` so links look good on LinkedIn, TikTok bio links, WhatsApp and X.
- New game = a uni application (`src/apply.js`, `src/admissions.js`): 1) your application (name, home/international, grades, personal statement opener), 2) choose one of 5 fictional London unis and a course (entry points shown), 3) decision + offer letter + student number (unconditional, conditions met, Clearing, or foundation year), 4) online enrolment (details, Student Finance or CAS/visa, student agreement, ID photo) -> your student ID card in the uni's colours. Optional "about you in real life" (stage, real uni, updates opt-in).
- Your uni and course show on your student ID card, the Uni Portal message and the welcome. Personal statement gives a small starting bonus.
- Answers are logged as an `enrolled` event and saved to `player_info` (needs `supabase_v36.sql`). Admin page has a new 🎓 Players tab with breakdowns and a CSV download.

## v3.7 payments: Store + Ads Manager (Stripe Payment Links)
- `supabase_v37.sql`: `store_products` (prices + Stripe Payment Link per product, edited in admin), `purchases` (written only by the webhook), `claim_purchases()`, self-serve columns on `game_ads`, brand image uploads.
- `supabase/functions/stripe-webhook/index.ts`: verifies the Stripe signature, checks the amount, records the purchase / marks the ad paid (status `in_review`). Secret: `STRIPE_WEBHOOK_SECRET`. JWT verification OFF.
- Checkout links carry `client_reference_id = <kind>__<productId>__<playerId|adId>`.
- Game: Menu → Freshers Store; items are claimed on load and every 15s for 10 min after opening checkout.
- `ads.html` + `src/adsmanager.js`: brands sign in, design the ad, pick a package, pay; admin approves in the Ads tab.

## v3.9 real London universities
- `src/admissions.js`: 12 real London universities (UWL, Brunel, Westminster, QMUL, KCL, UCL, LSE, Imperial, Greenwich, Kingston, Middlesex, Goldsmiths) with rough entry points for gameplay. Old saves map onto them. Offer letters and cards are clearly labelled as in-game ("not a real offer", "not a real ID", "not affiliated").

## v3.8 3D map + phone apps
- `src/map3d.js`: the map is now the live 3D city from above with a tappable label on every place and landmark (Lagos Life style). Area picker (campus, Shepherd's Bush, White City, Marble Arch, Hyde Park, whole map), Names toggle, Me, zoom, drag to pan, tap a building or the ground. Tap a place: Go / GPS / Cab / Nearest Tube. The old flat map is the "2D map" button.
- Phone: new 📢 Ads Manager app (your real-brand campaigns, status, Pay for unpaid ones, prices, New campaign) and 🛍️ Store app.

## v4.6 safety, legal, and builds for game sites
- **Safety:** chat filter (swears masked, slurs blocked, links / phone numbers / social handles removed), tap any chat message to **mute** or **report** a player (reports go to the admin's new 🚩 Reports tab; run `supabase_v39.sql`), offensive usernames and character names are refused, and Menu → 🛡️ Safety & privacy explains the rules.
- **Legal:** a 13+ age check before playing, `privacy.html` and `terms.html` (DEGESH FASHIONS LTD, UK GDPR), a non-blocking cookie / play-stats notice, and a "turn play stats off" switch that stops analytics.
- **Game sites:** `npm run build:crazygames` → `dist-crazygames/` (CrazyGames SDK v3: loading and gameplay start/stop), `npm run build:itch` → `dist-itch/`. These builds are single-player, start in one click (13+ check → straight into the game with a quick-start student), and have no store, Ads Manager, Uni League, share links or links out (CrazyGames rules). About 2.4 MB, 10 files.

## v4.5 the first Blender model: a proper London double-decker
- `public/models/bus207.glb` (280 KB, ~4k triangles) is modelled in Blender: rounded red body, both window decks with pillars, front and middle doors on the kerb side, wraparound windscreen, destination blinds front and back ("207 White City"), headlights, tail lights, mirrors, black skirt and two axles. The source file is `blender/freshers_models.blend` (outside `web/`).
- `src/busmodel.js` loads it once, merges it into a dozen draw calls and swaps it in for the 207 and the city traffic buses (94 Piccadilly Circus, 148 Camberwell Green). If the file can't load, the old box bus stays.
- The 207's inside now matches the real deck heights: upper deck floor at the top window line, stairs at the back, the driver on the right and the card reader by the front door.

## v4.4 London map and safer roads
- **The map is now a proper London street map** (🗺️ Map, with 🛰️ 3D one tap away): named roads (Uxbridge Road, Goldhawk Road, Westway, Wood Lane, Holland Park Avenue, Bayswater Road, Oxford Street, Park Lane…), A-roads in yellow, back streets, parks (Walpole Park, Kensington Gardens, Hyde Park, Green Park), the Thames, area names (Ealing, Shepherd's Bush, White City, Notting Hill, Marylebone, Mayfair…), the Central line with every station from Ealing Broadway to Marble Arch, the 207 route, landmarks, a blue "you are here" dot with heading, scale bar, pinch/scroll zoom and drag to pan. Tap any place for Go / GPS, or tap a street to drop a pin.
- **Buses and cars stop for people:** zebra crossings with flashing Belisha beacons and people crossing at them; the 207 and the traffic stop for anyone in the road ahead (you, students, shoppers), wait at red lights and queue behind cars.

## v4.3 UWL campus, sound, first day, league
- **The campus is modelled on UWL's St Mary's Road site in Ealing:** brick teaching zones (Lady Byron, Warwick) joined by the glazed **Heartspace** atrium, the new glass-and-timber entrance with its green wall, green roof, planters and steps, the **Paul Hamlyn Library**, the **William Brake Student Services Centre**, **Pillars Restaurant**, the **UWL Sports Centre**, the **Students' Union** with Freddie's, and the **Westmont Enterprise Hub**. Lectures are in **Weston Hall**. Street signs for St Mary's Road. Names only, no logos or crests.
- **Sound:** footsteps (indoor and outdoor), bus engine and doors, bus stop announcements and bell, Tube rumble, door beeps, "Mind the gap" and next-station announcements, crowd noise in stations and restaurants, street ambience.
- **Your first day:** a guided checklist with GPS: walk, collect your card, Heartspace and Weston Hall, your first lecture, food, first night out. £20 + 5 Rep at the end.
- **Phones:** the resolution drops automatically when frames are slow; Performance mode draws less far away and the minimap updates less often.
- **Come back daily:** a 7-day login streak (£10 up to £75 + Rep), a different event every week (Double Shift Week, Society Week, Study Sprint, Club Week, Uni League Week), and the **Uni League** (Menu → Uni League): every player scores for the uni they picked. Run `supabase_v38.sql`.
- **Share your student card:** Menu → Share your student card makes a picture of your in-game card with the game link, ready for TikTok, Instagram or LinkedIn (+3 Rep the first time).

## v4.2 choose how you travel
- Tap **🧭 Go** on the map (or a mission across London) and pick: **Walk**, **ride your bike/e-scooter**, **drive your car** (parking £4 across London), the **207 bus**, the **Tube**, or **book a cab**. Only the options that make sense for that trip are shown.
- **Bus:** you walk to the nearest stop and wait, with a live countdown. When the 207 pulls in you get on, pay at the reader (Oyster, or contactless), ride, the bell rings for your stop, you get off and walk the rest.
- **Tube:** you walk into the station, touch in for your destination, go down to the platform, board when the doors open, ride, then walk out of the other station to where you're going.

## v4.1 inside the bus, the Tube and restaurants
- **Restaurants** (Pie & Mash, Chicken Palace, Chinatown Wok, Marble Arch Grill, Marble Arch Café): walk in, order at the counter or from your table, the food is brought to your seat, tap Eat and your character eats it. Food, Energy and Stress change, time passes.
- **Tube stations** (Ealing Broadway, Shepherd's Bush, White City, Marble Arch): pick a destination, buy an Oyster the first time, touch in at the barriers, wait on the platform with the countdown board, board when the doors open, sit down, ride, and get off at the other station.
- **The 207 bus** now has a real inside: two decks of seats, poles, stairs, the driver and the reader. Tap on to pay, then change seat or go up/downstairs while you ride.

## v4.0 everything 3D
- Corner minimap is a live 3D view (a second camera over you, drawn into the minimap's corner), with you, players, route and markers on top. The 2D map is gone: the map is always the 3D city.
- `src/look.js`: gradient sky dome with a sun glow, drifting low-poly clouds, textured grass, paving and asphalt.
- `src/studio.js`: 3D models of everything you buy: outfits on your character, accessories close up, bikes/scooters/cars, Store packs. Thumbnails in every shop + a spinning, draggable 3D preview at the top of the DEGESH shop and the jewellers.
- 3D phone (tilted device with depth and glare, flips up when opened) and 3D sheet animations; your character holds a phone in the world while it's open.

## Code map
| File | What it does |
|---|---|
| `src/data.js` | All content: places, activities, missions, outfits, housing, businesses, money rules |
| `src/game.js` | Rules and state: clock, stats, money (only via `apply`), rent, lectures, Heat, missions, saving |
| `src/world.js` | The 3D campus, lighting/day-night, walkable grid |
| `src/character.js` | Low-poly student models + name/speech labels |
| `src/path.js` | Tap-to-walk pathfinding |
| `src/npc.js` | Students who wander and chat |
| `src/net.js` | Online players and chat (Supabase Realtime) |
| `src/ui.js` | HUD, menus, creator, wardrobe, bank, businesses |
| `src/main.js` | Boot, input, camera, game loop |


## What's in v2.2
- Phone (P key / dock): Messages (NPCs + real players), Calls, Friends, Uni portal, Timetable, Campusgram, Bank, Jobs, Map, Leaderboard, Missions, Settings.
- Uni life: 4-week terms, coursework with deadlines (Library), exams in week 4 (Sports Hall), term results, Year 1 ending after 3 terms.
- Campus: Library, Canteen, Student Services, Sports Hall + pitch, Bus stop to town (restaurant job, club, cinema, bowling, chicken shop, market, barber).
- Relationships: friendship levels, calls, ask a close friend out (60+), dates, bond that fades if you ignore them.
- Online (Supabase Realtime): see players, campus chat, private messages, shared Campusgram posts, live leaderboard.

## What's new in v2.3
- Walk inside the Lecture Block, Library, Canteen, your Halls flat and the Students' Union (src/interiors.js).
- Tap your student card on the reader to open the gates (Lecture Block, Library). Lose it on a night out and you need a new one from Student Services (£10).
- Real lectures: sit down, the lecturer goes through slides on the projector, then a quick question for bonus Grades.
- Phones: on-screen joystick, and the in-game phone now closes with ✕ or the home bar.

## What's new in v2.4
- Student card everywhere: tap in and tap out at the Lecture Block and Library gates (logged in the Uni app), and register your attendance at the green reader before each lecture (on time or late).
- Library self-service kiosk: tap your card, borrow up to 3 books for 7 days, return them (late fee £1/day). Books double coursework progress for their module and double revision.
- Walk-in DEGESH store: racks for tracksuits, hoodies, T-shirts, caps and trainers, with mannequins; try things on before you buy; caps, hoodies, tees and trainers show on your character (and to other players online).
- New mission: Card Carrying Student.

## What's new in v2.5
- New people: jointed human characters (hips, knees, elbows, neck), faces that blink (eyes, brows, nose, mouth, ears), 6 hair styles (Short, Afro, Long, Buzz, Braids, Bun), proper walk/run cycle, sitting and idle breathing.
- Needs like a real life sim: Food (hunger) and Hygiene meters. Eat, cook, shower and do laundry. Starving drains energy; smelling bad halves Rep gains.
- Halls: bathroom (shower), laundry room, cook groceries in the flat kitchen. Corner Shop and market sell groceries.
- Personal tutor office hours (Lecture Block lobby, Tue/Thu 13-16, once a week, Grades +4).
- Bikes and e-scooters from the bike shop in town: ride them round campus (🚲 button), visible on your character.
- Wednesday society night bonus at the SU. New missions: Adulting, Wheels.

## What's new in v2.6
- Choose your course (Cybersecurity, Business, Law, Nursing, Computer Science, or Undecided): own modules, coursework, books and lecture slides (src/courses.js).
- First-time tutorial (replay from Menu). Graphics setting: Performance (no shadows, default on phones) or Quality. Background music (generated, toggle in Menu).
- Train Station (west end of the avenue): Railcard, day out in London, go home to see Mum, Brighton beach day, internship interviews and paid Friday internship days.
- Campus events calendar: Freshers Fair, Halloween, Bonfire Night, Careers Fair, Winter Ball, Summer Ball, with limited DEGESH drops. SU texts you about them.
- Your room: homeware store in town (posters, plant, rug, fairy lights, desk lamp, speaker, games console); they appear in your room and give bonuses.
- Driving school (lessons, theory, practical) and a first car. Shared house as a new housing option.
- Weather: rainy days. Quieter campus at night.
- Online: study together in the library for bonus grades, quick invites, send £10 gifts to real players.
- 3-year degree: after year 3, Graduation Day with your final classification and a graduate job offer.
- "Shop the real DEGESH collection" link in the in-game store.

## What's new in v2.7
- Accounts and cloud saves (src/cloud.js): sign in or create an account from the title screen or Menu. Your save uploads automatically every time the game saves, and loads on any device. If the device you sign in on is further ahead, that save wins.
- Supabase tables: `saves` (one row per player, row level security so players can only read/write their own) and `events` (insert-only analytics: session_start, new_game, mission_done, term_report, graduated, game_over).
- To see analytics: Supabase dashboard > Table editor > events (or SQL: select name, count(*) from events group by name).

## What's new in v2.8
- **The city** east of campus: roads, traffic lights, cars that stop at reds and honk, pedestrians, houses with addresses, a tower block, a park and a Metro entrance.
- **Clubs with their own music**: Lagos Nights (Afrobeats & Amapiano), The Shed (Grime), Yard Vibes (Dancehall), Bhangra Palace, Warehouse 9 (House & Techno), Low Key Jazz Bar (Lo-fi). Open 20:00-04:00, £8 entry once a night. All music is generated live (`music.js`), no audio files.
- **Driving**: proper steering and speed, speedometer, car radio with stations, gold GPS line and a minimap that follows you.
- **Phone**: type anything to Mum, flatmates, friends or your partner and they answer in their own voice (`chatbrain.js`). Voice notes (real mic recordings, sent live to online players). **Snap** camera with selfie/back cameras, filters, stickers and captions; post to Campusgram or send to anyone. Gallery, **Nightlife** and **FoodDash** apps.
- **FoodDash deliveries**: pick up from Jollof Kitchen, Chicken Palace or Wok This Way and drop at a real address before the timer ends. Fast drops earn tips.
- Text a mate "club tonight?" and they meet you there for bonus Rep.

## What's new in v2.9
- **Eastside**: the city now runs past the clubs to Arena Road. New: Box Office, Laugh Factory, Westway Arena, AdSpace Agency and the Police Station, with more roads, junctions, traffic and houses.
- **Shows and tickets**: buy tickets at the Box Office or in the phone Wallet (with a scannable ticket). Comedy, poetry and open mic Mon to Wed at the Laugh Factory; Grime, Afrobeats, Amapiano and R&B Thu to Sun at Westway Arena. No ticket, no entry.
- **Billboards** (8, including the Arena's big screen and one on top of Thames Tower) rotate DEGESH drops, the DEGESH TikTok live, tonight's show, sponsor ads and players' own ads. Tap a billboard to open it.
- **AdSpace Agency**: book your own billboard campaign (personal brand, businesses or party). Online players see your ad too.
- **DEGESH store, for real**: a drop wall and phone app fed by the drop feed, with countdowns to release time, "Buy the real one" links to degeshfashions.com, a TikTok live screen, and a ring light where you go live.
- **Go Live**: stream from anywhere, with viewers, comments and gifts (real game money), shout-outs and showing your fit.
- **Story**: five chapters with Tunde, Kemi, Maya and Officer Davies.
- **20 hidden DEGESH tags**: find them all for the Gold Tag tracksuit.
- **Street events**: busker, dance battle, food market, DEGESH giveaway, cage football and a car meet.
- **Police**: red lights and speed cameras raise Heat. At Heat 40 the police chase you, so lose them or get pulled over (£60 fine).
- **Admin page** (`/admin.html`): publish DEGESH drops (photo, price, colours, product link, release time), flip the TikTok live on or off, and run sponsor billboard ads. Needs `supabase_v29.sql` run once.

## What's new in v3.0
- **Sit, lie down, sleep**: tap any bench, sofa, chair or bed to sit or lie on it. Resting slowly brings back Energy. Beds offer sleep until morning, a power nap or just lying there. Benches by the fountain, in the park, at the Metro, on Arena Road and outside FreshMart; seats in Halls, the SU, the clubs, the Laugh Factory and your home.
- **Full map** (🗺️ button or the minimap): drag, zoom, tap any place to walk there, set a purple GPS line, or call a cab.
- **Zoom Cabs**: ride anywhere for £3 + 6p a metre (phone app or the map).
- **Your home**: move to a studio in Thames Tower or the shared house at 26 Victoria Street and get a real place with a bed, sofa and TV, kitchen, bathroom, desk and a city view. 🏠 Home in the dock takes you there.
- **International students**: pick where you're from (12 countries). You land at Heathrow, arrive by train with a suitcase, get money from home each term, have a 20 hours a week work limit in term, and a "Settling in the UK" checklist: UK SIM, International Office, bank account, GP, International Students' Society.
- **New places**: Westway Bank (savings with 2% weekly interest) and FreshMart (cheap big shop and a world foods aisle).

## v4.7 security hardening
- `supabase_v40.sql`: username sign-in locks for 15 minutes after 5 wrong passwords (it used to allow unlimited guesses), admin access is checked by account id instead of email, the `media` bucket only takes images up to 5 MB, and brand ads have length and https-only link limits.
- Ad brand names and headlines are escaped in the link popup; HTML escaping now covers single quotes too.
- The Stripe webhook no longer returns database error text to callers.
- `supabase_v41.sql`: Uni League anti-cheat. The server sets the timestamp and clamps scores: first post max 1500, then at most +600 per real hour (+100 slack). Faked jumps are cut back quietly.
- Vite upgraded to 6.4.6 (fixes dev-server vulnerabilities). `npm audit`: 0 vulnerabilities.
