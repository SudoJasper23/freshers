# Freshers on itch.io: launch kit

## 1. Create the page (5 minutes)
1. Go to https://itch.io/game/new (log in with the DEGESH account).
2. **Title:** `Freshers`
3. **Project URL:** `degesh.itch.io/freshers` (or your username)
4. **Short description / tagline:** `Your first year at uni. Pass, get paid, get Rep, don't get caught.`
5. **Classification:** Games. **Kind of project:** HTML.
6. **Release status:** Prototype.
7. **Pricing:** No payments.
8. **Uploads:** upload `Freshers-v1.0.zip` and tick **"This file will be played in the browser"**.
9. **Embed options:**
   - Viewport dimensions: **1280 x 720**
   - Tick **Mobile friendly**, orientation **Landscape**
   - Tick **Automatically start on page load**: off (leave unticked so phones get the Run button)
   - Tick **Fullscreen button**
   - Leave "SharedArrayBuffer support" unticked
10. **Description:** paste the text in section 2.
11. **Genre:** Simulation. **Tags:** see section 3.
12. **Cover image:** `cover.png` (630x500). **Screenshots:** the `screenshot-*.png` files.
13. **Community:** turn on **Comments** (that's where testers leave feedback).
14. **Visibility:** start with **Restricted** (only people with the link + password) for friends, then **Public** when you're happy.
15. Save, then click **View page** and play it once on your laptop and once on your phone.

## 2. Description (paste this)

> **FRESHERS** - a DEGESH game. Free, in your browser, no download.
>
> You've just started your first year at a London uni. Your student loan has landed. Rent leaves every Monday. Lectures start at 9. The flat next door keeps nicking your milk.
>
> **Live your uni life however you want:**
> - Make your own fresher and rep the DEGESH tracksuit
> - Work shifts at the bakery or the DEGESH pop-up to stay out of your overdraft
> - Turn up to lectures, or don't, and watch your Grades drop
> - Build your Rep at the SU, with societies and flat parties
> - Prank the rival flat... but pile up too much Heat and security will fine you
> - Buy new DEGESH fits and move out of halls into your own studio
> - 8 story missions across your first two weeks, or ignore them and do your own thing
>
> Works on laptop and phone (turn it sideways).
>
> **This is an early public playtest.** The art is placeholder and we're changing things every week based on what you tell us. Leave a comment: what was fun, what was boring, what broke.
>
> Made by Sodeeq & Umar under DEGESH.

## 3. Tags
`life-simulation`, `simulation`, `open-world`, `university`, `student`, `london`, `uk`, `browser`, `mobile-friendly`, `singleplayer`

## 4. Share it
- WhatsApp / X / TikTok post: `We made a uni life game you can play in your browser. Free, 2 minutes to get going: <link>. Tell us what you think in the comments.`
- Ask the first 5-10 testers to answer the questions in TESTING.md in the itch comments.

## 5. Updating it later
Build with **Freshers > Build WebGL (fast playtest)**, zip the contents of `Builds/WebGL` (index.html, Build, TemplateData at the top of the zip, not inside a folder), then on the itch page: Edit game > upload the new zip > delete the old one > Save. Players get the new version on refresh.
