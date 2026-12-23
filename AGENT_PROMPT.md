# AGENT PROMPT: Online Therapy Platform (Therapist Matching Quiz, Session Booking, Crisis Notice, WhatsApp Handoff)

## Step 0: Work inside this folder
This `AGENT_PROMPT.md` is already inside the project folder `online-therapy-platform/`. Write every file **inside this same folder**. Do not create another project folder.

```
online-therapy-platform/
├── AGENT_PROMPT.md     # this file (leave it)
├── README.md           # how to customise (brand, therapists, fees, safety copy, WhatsApp)
├── index.html          # landing (hero, safety strip, matching teaser, therapists, how it works, footer)
├── therapist.html      # therapist profile (reads ?id=...) with booking panel
├── match.html          # matching quiz → 3 suggested therapists (no diagnosis, ever)
├── book.html           # session booking + slot picker + WhatsApp handoff
├── crisis.html          # crisis help: 999, national helplines, grounding steps, what to do next
├── policy.html         # privacy, terms, confidentiality, cancellation and safety policy (tabs)
└── assets/
    ├── CREDITS.md      # source + licence of every online image used
    ├── css/style.css   # design tokens, calm gradients, focus states, animations
    ├── img/            # fallback SVGs, logo, favicon
    └── js/
        ├── config.js   # brand, WhatsApp number, fees, helplines, storage keys (EDIT HERE ONLY)
        ├── data.js     # therapists, quiz questions, concerns, session types, reviews, FAQ
        ├── match.js    # shared scoring + recommendation logic (single source of truth)
        ├── store.js    # match/shortlist/draft store + toasts (window.Thera)
        ├── app.js      # landing UI
        ├── therapist.js # profile page logic
        ├── quiz.js     # matching quiz engine + result screen
        └── book.js     # slot picker + reference ID + WhatsApp message
```

## Goal
A calm, careful **online therapy practice website** for Bangladesh: individual counselling, couples sessions and adolescent support offered online (video/voice) and in person in Dhaka. A visitor answers a short **matching quiz** (concerns, format, language, budget band, availability), gets 2–3 **suggested therapists with a labelled reason** ("matches your preferred language and evening slots"), reads a profile, and **books a session** — handed to the practice on **WhatsApp** with a reference ID. The practice confirms the slot and payment manually.

**Hard boundaries, non-negotiable:**
- This is **not an emergency service**. A visible, persistent "not for emergencies → call 999" notice appears in the navbar strip, above the footer, on every booking screen and on `crisis.html`.
- No diagnosis, no assessment scores, no "you have X" language, no treatment promises, no success-rate numbers, no fake "verified" badges. The matching quiz is a **preference matcher**, not a clinical tool — say so on the quiz start screen and the result screen.
- Crisis guidance must be prominent and reachable from every page: `crisis.html` with the Bangladesh national emergency number **999**, plus honest wording for helplines (placeholders in `CONFIG` that the owner must verify, with a visible "confirm current numbers" note). Never invent a helpline number and present it as live.

Out of scope: real video calls, payments, clinical records, e-prescriptions and any automated mental-health advice.

## Quality bar: this is a premium, sellable theme
This site is sold as a **commercial website theme**, so it must look and feel like a top template on a premium marketplace, not a quick demo.
- **Own visual identity.** Follow the design direction below exactly. It must not look like a generic Tailwind starter (no loud medical blue, no stock "hands holding" hero, no centred everything). Use soft asymmetry, calm large type and generous whitespace.
- **Design tokens in one place.** Put colours, fonts, radius and shadows in `tailwind.config` (inline `<script>` before the Tailwind CDN config runs) **and** as CSS variables in `style.css`, so a buyer rebrands the whole theme by changing a few values.
- **Typography.** Maximum two families plus one mono for fees, slot labels and reference IDs. Fluid sizes with `clamp()`. Tight letter-spacing on large headings, comfortable line-height (1.65–1.75) on body text, max ~65 characters per line for readability.
- **Spacing and depth.** 8px rhythm, consistent radius, very soft shadows, hairline borders. Sections breathe (96–128px vertical padding on desktop).
- **States.** Every interactive element has hover, `focus-visible`, active and disabled states. Design empty, error, loading and success states — including "no matches" and "no session booked yet".
- **Micro-interactions.** Restrained and gentle: a slow breathing glow behind the hero, question cards that ease in, a progress arc that fills, image fade-in, animated toasts. Animate only `transform` and `opacity`, 200–700ms, easing `cubic-bezier(.22,1,.36,1)`. **No flashing, no bounce, no confetti** — this is a mental-health context.
- **Mobile first.** Full-screen mobile menu with staggered links, sticky bottom bar ("Find a therapist" / "Book a session") on profile and booking pages, 44px minimum tap targets, no horizontal scroll at 360px.
- **Real content.** No lorem ipsum. Realistic Bangladesh-context copy, session names, BDT prices (৳) formatted with Bangladeshi grouping (`৳2,500`), therapist bios in careful plain language.
- **Consistency.** Header, footer, crisis strip, WhatsApp bubble and toasts look and behave identically on every page.
- **SEO and sharing.** Unique `<title>` and meta description per page, Open Graph tags, SVG favicon, and JSON-LD (`MedicalBusiness` → use `LocalBusiness` + `Service` to stay honest; do not claim `MedicalClinic` credentials the theme cannot verify).
- **Accessibility.** WCAG AA contrast, semantic landmarks, `alt` text, `aria-label` on icon buttons, keyboard navigation, focus trap in drawers/modals, `Esc` closes overlays, `aria-live` for quiz and form feedback, respect `prefers-reduced-motion`.
- **Performance.** No heavy libraries. Lazy-load images, set `width`/`height`, size CDN images through URL parameters.

## Dual theme: light and dark (required)
Every page ships with **both a light and a dark theme** of equal quality. Neither may look like an afterthought — a dark theme is often what someone browsing at 2 a.m. needs.
- The palette in the design direction defines this theme's **default** mood. Design the other theme as a true counterpart with the same identity (same sage/plum accent hues, tuned for contrast). It must not be a simple colour inversion.
- Tailwind `darkMode: 'class'` on `<html>`. All colours come from CSS variables (`--bg`, `--surface`, `--surface-2`, `--text`, `--muted`, `--border`, `--primary`, `--accent`, `--danger`, `--shadow` …) defined for `:root` and `.dark`, and mapped into `tailwind.config` colours, so components never hardcode a theme colour.
- **Theme toggle** in the navbar and mobile menu (sun/moon icon with a smooth rotate/morph animation). First visit follows `prefers-color-scheme`; the choice is saved in `localStorage` (`th.theme.v1`) and shared by all pages.
- **No flash:** a tiny inline script in `<head>` (before CSS paints) applies the saved/system theme class. Theme changes cross-fade colours in ~250ms (respect reduced motion).
- Check both themes for: AA contrast, the emergency notice (must stay legible — never low-contrast red on dark), quiz cards, slot grid, form fields, focus rings, therapist cards, toasts, drawer, WhatsApp bubble, footer and the logo (provide light and dark variants).
- Set `<meta name="theme-color">` for both schemes and update it on toggle. Print styles (`@media print`) always use the light theme (the appointment slip must print cleanly).

## Tech rules (strict)
- Pure HTML, CSS, vanilla JavaScript. No frameworks, no build tools, no chart libraries.
- Tailwind CSS via CDN: `https://cdn.tailwindcss.com` (configure theme tokens with `tailwind.config`).
- Lucide icons via CDN, pinned: `https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js`. Call `lucide.createIcons()` after every dynamic render.
- Google Fonts: **"Fraunces"** (soft serif, low weight contrast) for headings, **"Inter"** for body, **"IBM Plex Mono"** for fees, slot labels and reference IDs.
- Opens by double-clicking `index.html`, no server needed (no `fetch` of local JSON; data lives in JS files).
- Fully responsive (test at 360px, 768px, 1024px, 1440px).

## Proven patterns to reuse (reference theme)
A reviewed theme in this kit already solves the shop mechanics well: `shopkhana/` in this repo (branch `main`: https://github.com/SyedAmirAli/templates/tree/main/shopkhana) (read `js/store.js`, `js/checkout.js` and the scripts at the bottom of `index.html` and `product.html`). **Learn the patterns, do not copy its look, copy or brand.**
- **One shared store module** — an IIFE exposing `window.Thera = { matchResult, saveMatch, shortlist, toggleShortlist, draft, saveDraft, bookings, addBooking, profile, saveProfile, toast, onChange }` — used by every page so the quiz result, the shortlist and the booking stay in sync.
- **One shared matcher** — `match.js` exposes `window.TheraMatch = { score(therapist, answers), rank(answers), reason(therapist, answers) }`. The quiz page, the therapist page ("why this was suggested") and the landing teaser all call the same function; never duplicate weights.
- **Event delegation with data attributes** (`data-option`, `data-therapist`, `data-slot`, `data-copy`, `data-open-drawer`) on `document`, so dynamically rendered cards work without re-binding.
- **Safe storage:** versioned keys (`th.match.v1`, `th.draft.v1`, `th.shortlist.v1`, `th.profile.v1`), every `localStorage` read/write wrapped in `try/catch`, parsed data validated, unknown therapist IDs dropped.
- **Sensitive-data rule:** never store free-text notes about someone's mental health in `localStorage`. The concern answers are stored as **option IDs only** (no free text), and the UI explains this. Add a one-click "clear everything on this device" button in the footer and on `policy.html`.
- **Escape every string** inserted with `innerHTML` through an `esc()` helper (names, notes).
- **Forms:** 16px input text on mobile (prevents iOS zoom), correct `type`, `inputmode` and `autocomplete`, Bangladesh district `<select>`, inline errors in one error box that scrolls into view.
- **Overlays:** drawer/modal/menu share one scrim, lock body scroll only while an overlay is open, return focus to the trigger on close, `Esc` closes the top one.
- **Listing UX:** therapist search with a removable query chip, live result count, filter reset (language, format, fee band, availability, focus), designed "nothing found" state, sort select.
- **Detail UX:** breadcrumb, tabs, sticky booking card, related therapists (different from the current one), "recently viewed" strip from `localStorage`.
- **Engagement:** trust strip, testimonial slider (first-name-only, clearly labelled as illustrative sample quotes), FAQ accordion.

## Images and video assets (important)
- When the design needs photos, **search the internet and use copyright-free assets loaded straight from their CDN**. Do not download them into the project.
- Allowed sources: **Unsplash** (`images.unsplash.com`), **Pexels** (`images.pexels.com`, `videos.pexels.com`), **Pixabay** (`cdn.pixabay.com`), **Mixkit** (free video). For avatars use Unsplash portraits or `i.pravatar.cc`.
- **Every asset must match its context, and must be dignified.** Therapist portraits show a calm, professional adult in soft daylight; the hero shows a quiet room with two chairs or a laptop on a table with a plant — never a distressed person, never a staged therapy "cry" photo, never medical imagery. Use a muted sage/plum mood across all photos.
- Open every URL once to confirm it loads and shows the right subject. Add size parameters (for example `?w=900&q=80&auto=format&fit=crop`) so pages load fast.
- No assets from Google Images, brand websites, watermarked stock, or anything needing attribution you cannot give. **No real brand logos** and **no fake credential badges** ("licensed", "accredited", "verified") — show qualifications as plain text fields the owner fills in, with a note that the owner must be able to substantiate each claim.
- Every `<img>` needs `alt` text, `loading="lazy"` (except the hero), and an `onerror` fallback to a local SVG in `assets/img/`. Videos need a `poster` and `muted autoplay loop playsinline`.
- List every asset in `assets/CREDITS.md` (URL, source, what it shows, licence).

## Design direction: "Quiet Room"
- Mood: a quiet room with a warm lamp — sage walls, plum upholstery, paper and soft shadow. Spacious and unhurried, with nothing competing for attention.
- Palette (light): warm paper `#F7F4EF`, surface `#FFFFFF`, ink `#1B2422`, muted `#6B7A75`, hairline `#E3DED4`, sage `#4E7A69` (primary), deep plum `#5A3B52` (accent), soft clay `#C0755E` (attention, never alarm red), emergency red `#B3261E` reserved **only** for the 999 notice.
- Palette (dark): base `#101614`, surface `#161E1B`, surface-2 `#1D2622`, text `#ECF1EC`, muted `#9AA7A1`, border `#263129`; sage becomes a soft luminous green, plum a muted rose; the emergency red lightens to `#FF8A80` so it stays AA on dark.
- Type: Fraunces headlines at a low optical weight, Inter body, IBM Plex Mono for `৳2,500`, `SAT 6 DEC · 19:00`, `TH-261205-K7Q2`.
- Shape: 16–22px radius, hairline borders, soft wide shadows, no hard black outlines. One plum block per page maximum.
- **Hero signature:** a wide, low-contrast photograph of a quiet room behind a soft sage gradient, with a single floating "matching card" that overlaps its edge, showing 3 suggested therapists and a labelled reason. A slow 8-second breathing glow sits behind the card (disabled under reduced motion).
- **Therapist cards:** portrait, name, languages, formats, focus tags, fee band, next available slot and a labelled "why this may suit you" line. Hover lifts 2px with a soft shadow; no aggressive transforms.
- **Signature component:** the **emergency & crisis bar** — a full-width, clearly bordered notice ("If you are in immediate danger, call 999") present on every page and linking to `crisis.html`; on booking and crisis pages it expands into a full card with grounding steps.

## Emergency and crisis safety rules (read before building any page)
- **The 999 notice is mandatory** on every page: a bordered bar directly under the navbar (or a link inside the navbar strip) with the text "This site is not an emergency service. If you or someone else is in immediate danger, call **999**." plus a link to `crisis.html`. It must be visible without scrolling on 360px width, keyboard focusable, AA contrast in both themes, and must never be hidden behind the mobile menu.
- `crisis.html` includes: the 999 call card (with `tel:999`), a "if someone is in immediate danger" action list (stay with them, remove means of harm, call 999 or take them to the nearest hospital emergency), a "what to say on the call" short script, a grounding exercise (5-4-3-2-1 senses, box breathing) that runs client-side only, and a helpline table.
- The helpline table renders from `CONFIG.helplines` as **placeholders with a visible note**: "Numbers change — the site owner must verify each number before publishing." Never present an unverified number as official. Include a labelled row for the national emergency service **999** (verified) and a labelled row linking to the government health portal as a safe fallback.
- Booking pages repeat a condensed version of the notice near the submit button and state that WhatsApp is not monitored 24/7 and is not for emergencies.
- Never use alarming red for ordinary UI; red is reserved for the emergency notice and destructive actions.

## Landing page sections (index.html)
1. Navbar: logo, links (Therapists, How it works, Matching, Fees, About, Crisis help), **theme toggle**, "Crisis help" text link in danger colour, and a sage **"Book a session"** button. Emergency bar sits directly beneath.
2. Hero: soft room photograph, headline ("Talk to someone who fits, not just anyone available"), sub-line, two CTAs ("Find my match" → `match.html`, "Meet the therapists" → `#therapists`), and the floating matching card.
3. Trust strip (confidential sessions, BDT fees shown up front, online or in person, Bangla and English sessions, free 15-minute intro call) — plain text chips, no fake badges.
4. **Matching teaser:** 4 of the 6 quiz questions previewed with the "this is a preference matcher, not a diagnosis" note, a 2-minute time estimate and a "Start matching" CTA.
5. **How it works:** 4 steps — answer a few preferences → see suggested therapists with reasons → book a slot → the practice confirms on WhatsApp. Mono step numbers, calm spacing.
6. **Therapist grid:** 8 therapists with portrait, languages, formats, focus tags, fee band, next slot; filter by language, format, fee band, focus and availability; search; sort.
7. **What a session is like:** room photo, agenda (first 10 minutes, what you want to work on, how often), what it is not (not a diagnosis, not a prescription), and the cancellation window.
8. **Fees transparency:** 3 session types (intro call free, individual 50 min, couples 75 min) with BDT prices, what is included, and a "what the fee covers" accordion (session time, notes, platform).
9. **Safety band:** the crisis card teaser with the 999 line and a "What to do in an emergency" link → `crisis.html`.
10. Sample testimonials (first names only, labelled "illustrative sample quotes from the theme") and FAQ accordion (confidentiality, records, fees, cancellation, online setup, what if I feel worse).
11. **Big footer**.

## Data (data.js)
```js
therapists: [{ id, name, initials, photo, title: "Counselling psychologist (title placeholder)",
               languages: ["Bangla","English"], formats: ["online","inperson"],
               focus: ["anxiety","relationships","grief","study stress","parenting","sleep"],
               fee: 2500, feeBand: "mid", years: 6, bio, approach: [],
               availability: ["Sat 18:00","Sun 19:00"], intro: true }]     // 8 therapists

questions:  [{ id, label, helper, options: [{ id, label, weights: { focus, format, language, feeBand, time } }] }]  // exactly 6

sessionTypes: [{ id, name, minutes, price, includes: [], forWhom }]        // 3 types
concerns:   [{ id, label, blurb, therapistFocus: [], note: "general information only" }]  // 8 concerns, no diagnostic copy
reviews:    [{ firstName, context, text, disclaimer: "illustrative sample" }]  // 5
faq:        [{ q, a }]
```
At least 8 therapists, exactly 6 matching questions, 3 session types, 8 concerns and 8 FAQ entries. Prices are **indicative**, therapists and quotes are **placeholder sample data**, and every concern blurb must be general information with no diagnosis, no severity scale and no treatment claim.

## Config (config.js): the owner edits only this
```js
const CONFIG = {
  brandName: "YOUR QUIET ROOM",
  tagline: "Careful, confidential counselling.",
  refPrefix: "TH",
  whatsappNumber: "8801XXXXXXXXX",   // international format, no + or spaces
  currency: "৳",
  practice: { address: "Practice address, Dhanmondi, Dhaka", hours: "Sat–Thu 10:00–20:00", email: "care@example.com" },
  emergency: { number: "999", label: "National Emergency Service (Bangladesh)", verified: true },
  helplines: [
    { name: "Kaan Pete Roi (emotional support)", number: "PLACEHOLDER — verify before publishing", verified: false },
    { name: "National Mental Health Helpline", number: "PLACEHOLDER — verify before publishing", verified: false }
  ],
  sessions: { introMinutes: 15, individualMinutes: 50, couplesMinutes: 75, cancellationHours: 24, platform: "Google Meet or phone call" },
  fees: { intro: 0, individual: 2500, couples: 3800 },
  matching: { minScore: 2, maxResults: 3, showReason: true },
  storageKeys: { match: "th.match.v1", draft: "th.draft.v1", shortlist: "th.shortlist.v1", profile: "th.profile.v1", theme: "th.theme.v1" }
};
```
Never hardcode these values elsewhere. Read them everywhere through `CONFIG`. `emergency.number` must be `999` and rendered from config. Any helpline with `verified: false` must render with the visible verification note and must not be click-to-call styled as official.

## Matching quiz (match.html)
- Six questions only: what brings you here (concern), preferred language, format (online / in person / either), fee band, preferred time, and whether you want a free intro call first. Each option carries **weights** for therapist attributes.
- Start screen states, in plain language: "This helps you shortlist a therapist. It is not a diagnosis, an assessment or medical advice."
- One question per screen, progress `Question 3 of 6`, back button, answers stored as **option IDs only**; no free-text fields anywhere in the quiz.
- Result screen: 2–3 therapists, each with a **labelled reason** built from the actual matched attributes ("Speaks Bangla and English · Offers evening online slots · Fee within your band"). If fewer than `minScore` matches exist, show the closest matches under the honest heading "Closest matches — we could not find an exact fit" plus a "talk to us" WhatsApp link.
- "No match" edge case must never produce an empty page: always show at least the practice contact card and the intro-call CTA.
- Result screen repeats the not-a-diagnosis line and adds "If you are in crisis, call 999" linking to `crisis.html`.
- Buttons: "See profile", "Book intro call", "Start over" (clears `th.match.v1` only).

## Therapist page (therapist.html?id=...)
- Breadcrumb, portrait, name, title placeholder, languages, formats, years, fee and next available slot.
- Bio, approach list, focus tags, "what a first session looks like", and a "why you may have been matched" panel that appears only when a stored match exists (built from `TheraMatch.reason`).
- No star ratings presented as clinical quality; any rating shown must be labelled "sample theme data".
- Sticky booking card: session type select, fee, next slot, "Book a session" → `book.html?therapist=<id>`, "Ask on WhatsApp", plus the condensed emergency note.
- Related therapists (same language or focus, excluding the current one) and a designed "not found" state.

## Booking page (book.html)
- Step 1 — **Session:** session type (intro / individual / couples), therapist (pre-filled from the query string, with "no preference" option), format (online / in person).
- Step 2 — **Slot:** day and time grid built from the therapist's availability; booked-looking cells are a **simulated availability display** labelled "shown availability is a demo snapshot — the practice confirms the real slot". Selecting a slot never reserves it.
- Step 3 — **Details:** name (or first name only), phone (valid BD `01XXXXXXXXX`), email optional, district + area, preferred language, optional short note with the helper "Please don't share details you would not want stored on this device", and a consent checkbox for contact.
- Step 4 — **Review & send:** summary with therapist, session type, format, slot, fee, cancellation window (24h), the WhatsApp-is-not-monitored note, the 999 notice and a required acknowledgement ("I understand this is not an emergency service and the slot is confirmed manually").
- Validate everything, show one error box, then build the WhatsApp message. Save the draft as the visitor types; store **no** mental-health free text beyond the current draft, and clear the draft after a successful send.
- Never claim a slot is reserved, never imply payment has been taken, never promise an outcome.

## WhatsApp handoff and bubble
- Every booking opens `https://wa.me/<CONFIG.whatsappNumber>?text=<encodeURIComponent(message)>` in a new tab. Nothing is sent until the customer presses send in WhatsApp.
- Build the message with line breaks and emoji exactly in this format, skip empty optional fields, and include the reference ID:
  ```text
  🌿 SESSION REQUEST — Ref: TH-261205-K7Q2

  👤 Name: ... · 📞 ...
  🧑‍⚕️ Therapist: ... (or: No preference)
  🗓️ Session: Individual · 50 min · Online
  🕕 Slot requested: Sat 6 Dec, 19:00
  💰 Fee shown: ৳2,500 · Intro call: No
  📍 Area: ...
  ✅ Understood: not an emergency service · slot confirmed by the practice
  ```
- Every submission gets a **reference ID** (prefix + date + 4 random characters, e.g. `TH-261205-K7Q2`), shown on the success screen and at the top of the message, and kept in the local booking list. Keep the encoded message under ~1,800 characters and never include the free-text note about distress in the prefilled message — include it only if the visitor ticks "include my note".
- Success screen: calm check animation, the reference ID with a **copy** button, "Open WhatsApp again", "Back to therapists", and the crisis line repeated.
- Next to the send button: fees are paid to the practice directly after confirmation; nothing is charged here.
- **Floating WhatsApp bubble** on every page: fixed bottom-right, official WhatsApp green, soft pulse ring, tooltip ("Questions about fees or fit? Message us") on hover and once after 4s on first visit. Opens `wa.me/<number>?text=Assalamu alaikum, I would like to know about booking a session`. It must never overlap the emergency bar, back-to-top, toasts or the mobile sticky bar.

## Big footer
Calm, multi-column footer (it is a selling point of the theme):
- Brand column: logo, one-line about text, social icons (Facebook, Instagram, YouTube, WhatsApp).
- Support column: crisis help, 999 call card, "what to do in an emergency", FAQ, fees.
- Therapists column: by language, by format, by focus, all therapists.
- Practice column: about, approach, confidentiality, cancellation policy, careers placeholder.
- Contact column: WhatsApp (click to chat), email and address placeholders, opening hours, "Get directions".
- A safety strip ("Not an emergency service · call 999") and a **"Clear my data on this device"** button.
- Bottom bar: copyright with auto year, links to `policy.html` tabs, a line stating the site is a demo theme and not a clinical service, back-to-top button.

## policy.html and README.md
- `policy.html` with tabs: Privacy, Terms of service, Confidentiality & records, Fees & cancellation, Safety & emergencies, Data on this device. Plain, careful wording — a demo theme, not legal or clinical advice. The safety tab must state the 999 rule, the WhatsApp monitoring limits and that helpline numbers must be verified by the owner.
- `README.md`: what the theme is, file map, how to change brand/colours/fonts, how to edit therapists and session types, how the matching weights work, how to change fees and cancellation terms, **how to verify and update helpline numbers before publishing**, how progress/match data is stored locally and how to clear it, how WhatsApp works, image sources, and a short "sell this theme" checklist with a safety-review step.

## Quality checklist (verify every item before finishing)
- [ ] All files inside `online-therapy-platform/`; works by opening `index.html`; no console errors.
- [ ] The 999 notice appears on every page, is visible without scrolling at 360px, is AA in both themes, and links to `crisis.html`.
- [ ] `crisis.html` contains the 999 call card, the immediate-danger steps, the call script, the grounding exercise and the helpline table with verification notes.
- [ ] No page contains a diagnosis, an assessment score, a severity scale, a treatment promise, a success-rate claim or a verified/accredited badge.
- [ ] Matching returns 2–3 therapists with real reasons, handles no-match and all-options cases, and never leaves the result page empty.
- [ ] Only option IDs are stored for quiz answers; no mental-health free text persists; "clear my data" works and is reachable.
- [ ] Booking validation, slot display labelling, fee display, acknowledgements and the WhatsApp message all match this prompt.
- [ ] Both themes polished; toggle saved across pages; no flash; system preference respected; motion is calm and disabled under reduced motion.
- [ ] Images are dignified and context-matched, load, have fallbacks and complete credits.
- [ ] Meta, Open Graph, JSON-LD, favicon, README and policy complete.
- [ ] Layout checked at 360px, 768px, 1024px, 1440px; no horizontal scroll; keyboard and `aria-live` respected.

## Output
Build in this order: `index.html` → `crisis.html` → `match.html` → `therapist.html` → `book.html` → `policy.html` → `README.md`. Write files in full (no TODO placeholders). Build `crisis.html` early so every later page can link to a real page. Finish with a short guide to editing therapists, matching weights, session types, fees, safety copy and verified helplines.
