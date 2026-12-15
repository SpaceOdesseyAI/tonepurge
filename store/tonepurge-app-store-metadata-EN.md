# TonePurge — App Store Metadata (English Version)

Paste-ready store metadata for App Store Connect, structured like the final NoteScope handover pack. The ASO colleague fills App Store Connect from this file; Chinese explanations and the materials checklist live in `tonepurge-listing-pack-ZH.md`.

> **Status (2026-12-14):** ASO colleague has confirmed the `speaker cleaner` keyword is fine to target (Diandian US search index 6160 / popularity 47). **App name reservation result and App ID have NOT come back yet** — every `[TO FILL]` below stays a placeholder until then. Do not create subscription IDs before the name `TonePurge` is successfully reserved. If reservation fails, fall back in order: PurgeTone, then GrilleTone, and re-check this whole file for the brand name before pasting anything.

## 0. Placeholders to fill first

| Field | Value |
|---|---|
| App ID | `[TO FILL — from ASO colleague after reservation]` |
| Bundle ID | `[TO FILL — generated when the app is created]` |
| SKU | `tonepurge-ios-001` (suggested) |
| Privacy Policy URL | `[TO FILL — deploy web-pages/privacy.html to a public URL]` |
| Terms of Use URL | `[TO FILL — deploy web-pages/terms.html to a public URL]` |
| Support URL | `[TO FILL — deploy web-pages/support.html to a public URL]` |
| Support email | `[TO FILL — public support email]` |

## 1. App name, subtitle, promotional text, keywords

| Field | Paste this | Characters / limit |
|---|---|---|
| App Name | `TonePurge: Speaker Cleaner Hz` | 29 / 30 |
| Subtitle | `Free Smart Cleaner for iPhone` | 30 / 30 |
| Promotional Text | `Free smart speaker cleaner for iPhone: remove water with precision waves, dust and deep-clean modes, stereo sound test. Annual plan or one-time lifetime — your choice.` | 167 / 170 |
| Keywords (en-US) | `phone,waves,remove,water,eject,dust,sound,test,frequency,generator,volume,boost,fix,wet,stereo,sweep` | 100 / 100 |

Keyword rules Apple enforces (follow them or the words are wasted):
- Keywords are indexed as a bag of words. A word repeated across name + subtitle + keyword field is indexed once. Verified for this draft: zero word overlap between name, subtitle and keyword field (name tokens `tonepurge/speaker/cleaner/hz`, subtitle `water/eject/dust/sound/test`, keyword field all distinct).
- Never put a competitor brand in the name, subtitle or keywords (Guideline 2.3.7) — no `clear wave`, `sonicclear`, `eject water` brand names etc.
- No space after commas in the keyword field (a space costs a character).
- Name, subtitle and keywords can only be changed with a new app version. Promotional text and description can be changed anytime without a new version.
- Title/subtitle/keyword coverage is still a draft for the ASO colleague to verify against Diandian before submission; if he changes any word, re-run the overlap + character check.

## 2. Category, age rating, pricing of the app itself

| Field | Value |
|---|---|
| Primary category | **Music** (category charts rank by primary category only; the monetizing head products in this niche sit in the US Music top-grossing top 100 — Clear Wave was Music free #50 / top-grossing #41 on 2026-12-14 — while the Utilities top-grossing threshold is far above this niche's revenue level) |
| Secondary category | **Utilities** (helps search/browsing relevance for the repair-tool intent; does not enter the Utilities chart) |
| Age rating | 4+ (expected; answer the questionnaire honestly) |
| App price | Free (with in-app purchases) |
| Availability | All territories unless the ASO colleague advises otherwise |

## 3. Description (paste as-is, 2193 characters / 4,000 max)

> You get what you pay for.
> 
> TonePurge is a smart, precision speaker cleaner for iPhone — built like a tool, not a toy. When water, dust or pocket lint leaves your speaker muffled, this speaker cleaner guides you through purpose-built water eject, dust clean and deep clean modes, each tuned for a specific job instead of one generic tone.
> 
> Start free: your first complete water-eject session is on us — a free cleaner session to remove water and hear the difference, so you can hear the difference before you pay anything.
> 
> CLEANING MODES
> • Water Eject — guided 165 Hz water eject mode to help push water out of the speaker grille, with timer and haptic feedback
> • Dust Clean — targeted sweep for dust and lint buildup
> • Deep Clean — extended frequency range for stubborn muffling
> • Frequency Sweep — full-range frequency generator sweep from 20 Hz to 20 kHz
> • Stereo Test — sound test to check the left and right speaker channels separately after cleaning
> 
> WHY TONEPURGE
> • Precision-tuned sound waves for every job, not one random noise for everything
> • A smart phone cleaner built only for the iPhone speaker — water, dust and lint, nothing else
> • Step-by-step guidance with timers and haptic feedback
> • Safe-by-design volume ramp-up and clear stop controls — stop anytime
> • Cleaning history, so you can track every session
> • Works fully offline, right on your phone. No account needed.
> • Clean, native iOS design — no clutter, no gimmicks
> 
> PRICING, YOUR CHOICE
> Annual or lifetime — you decide. TonePurge Pro is $19.99/year with a 3-day free trial (Best Value: under $0.39/week, save 92% vs paying weekly), or $4.99/week. Prefer to pay once? Lifetime access is a one-time $34.99 purchase — no subscription at all. Subscriptions auto-renew unless cancelled at least 24 hours before the trial or current period ends. Manage or cancel anytime in iPhone Settings > your name > Subscriptions. Refunds are handled by Apple.
> 
> TonePurge helps eject water and clear dust and lint from your speaker. It cannot repair physically damaged hardware. If your speaker was damaged by liquid, contact Apple Support or an authorized service provider. Use at a comfortable volume and stop if you hear distortion.

Writing rules (do not break them):
- First line is the positioning: "You get what you pay for." We do not fight a price war; we sell tool quality plus the annual-or-lifetime choice. Never disparage a competitor by name.
- Never write "#1", "best", or any guarantee of repairing damaged hardware — no evidence, review/complaint risk. The hardware limitation paragraph stays.
- Prices/trial in the description must match App Store Connect and the in-app paywall exactly, or Apple rejects. If prices change, update this section, section 6 and the paywall together.
- Copy promises that must be true in the build: guided volume ramp-up, timers, haptics, cleaning history, fully offline, no account, first water-eject session free. If a feature slips out of v1, delete its line before submitting.
- **iPhone Duo:** do NOT add any "optimized for iPhone Duo" claim to the description or screenshots until the build is actually adapted/tested on that model and 猫哥 confirms it. Draft line held for later (do not paste yet): "Tuned and tested for the latest iPhone models, including iPhone Duo."
- No social-proof numbers (downloads, ratings, user counts) in store copy until they are real. In-app demo social proof must be replaced with real data or removed before submission.

## 4. What's New (first release, paste as-is, 216 characters)

> First release: guided 165 Hz water eject (first session free), dust and deep-clean modes, a full 20 Hz–20 kHz frequency sweep, stereo channel test and cleaning history. Annual plan or one-time lifetime — your choice.

## 5. Screenshots — brief for retaking on a real device

Take real screenshots from the app on a real iPhone; do not submit design renders. Required sizes (verify against App Store Connect at upload time): 6.9" 1320×2868 and/or 6.5" 1284×2778 (mandatory set), 5.5" 1242×2208 if still requested. One big headline per shot, readable as a thumbnail, order follows the user's decision flow:

1. **You get what you pay for.** — `Precision-tuned speaker cleaning. Built like a tool, not a toy.` Home screen with the large cleaning button and mode cards.
2. **Water in your speaker? Eject it.** — `Guided 165 Hz water-eject mode with timer and haptics. First session free.` Water Eject running state, timer visible.
3. **More than one generic tone.** — `Purpose-built modes for water, dust and deep cleaning, plus a full frequency sweep.` Mode list / Deep Clean screen.
4. **Hear left. Hear right.** — `Stereo channel test to check each speaker after cleaning.` Stereo Test screen with left/right controls.
5. **Safe by design.** — `Guided volume ramp-up, clear timers, stop anytime. No guesswork.` Running session with volume guidance and Stop control visible.
6. **Annual, or pay once for lifetime.** — `Your choice. One-time lifetime available — no subscription required.` Paywall first screen with Yearly (Best Value), Weekly and Lifetime all visible, prices and trial terms legible.

Shots 1 and 6 carry the premium positioning and the annual-or-lifetime choice; do not hide the lifetime option. No competitor names, no "#1/best" claims, no fake ratings/download numbers, no iPhone Duo claim until verified (see section 3). Screenshot UI must match the submitted build.

## 6. App icon brief

1024×1024 px, PNG, no rounded corners, no transparency, no text. Light Apple-HIG look with the crimson primary color from the approved prototype: a bold speaker / sound-wave mark with a water droplet being ejected, readable at a glance as a speaker-cleaning tool and clearly distinct from neighbouring speaker-cleaner icons. Final icon file: `store/assets/icon-1024.png` (approved 2026-12-14, Stitch concept 02: phone bottom speaker grille ejecting a large droplet on crimson).

## 7. Subscriptions & IAP — create in App Store Connect (must match the copy exactly)

Create only **after** the TonePurge name reservation succeeds. Product IDs use the reserved name in lowercase; if the fallback name is used, rename the IDs to match.

| Field | Value |
|---|---|
| Subscription group display name | `Speaker Cleaner Pro` (19/30 chars; group display names are indexed, so it carries the main term instead of the brand) |
| Yearly product ID (suggested) | `tonepurge.pro.yearly` |
| Yearly display name | `Speaker Cleaner Pro Yearly` (26/30 chars; IAP display names are indexed for search and capped at 30 — the earlier 37-char draft would not fit) |
| Yearly IAP description | `All speaker cleaner modes, yearly plan` (38/45 chars) |
| Yearly price / trial | $19.99/year, 3-day free trial (Introductory Offer → Free Trial → 3 Days). Default selected on paywall, labelled Best Value (under $0.39/week; save 92% vs paying weekly: $259.48/year weekly vs $19.99) |
| Weekly product ID (suggested) | `tonepurge.pro.weekly` |
| Weekly display name | `Water Eject Dust Pro Weekly` (27/30 chars) |
| Weekly IAP description | `All water eject modes, weekly plan` (34/45 chars) |
| Weekly price / trial | $4.99/week, no trial (anchor price) |
| Lifetime product ID (suggested) | `tonepurge.pro.lifetime` |
| Lifetime display name | `Speaker Cleaner Lifetime` (24/30 chars) |
| Lifetime IAP description | `All modes forever, one-time payment` (35/45 chars) |
| Lifetime price / type | $34.99 one-time purchase, **non-consumable, NOT in the subscription group**, no subscription. Visible on the paywall first screen |
| Exit / retention offer | Closing the paywall once may show an offer extending the trial to 7 days. `[VERIFY before submission: confirm with 猫哥/ASO colleague how this is configured in App Store Connect (introductory/promotional offer mechanics and eligibility) so the in-app copy matches what Apple actually grants. Do not promise a 7-day trial the store configuration cannot deliver.]` |
| Free allowance | One complete Water Eject session free, no trial/purchase required; Dust Clean, Deep Clean, Frequency Sweep, Stereo Test and history are Pro |
| Auto-renew | Yes for weekly/yearly. Copy states: cancel at least 24 hours before trial/period end; manage in iPhone Settings > Subscriptions; refunds handled by Apple |

Prices and trial lengths in App Store Connect must match the in-app paywall and section 3 exactly, or Apple will reject the submission.

## 8. Privacy, terms, support URLs

Draft pages are in `web-pages/` (`privacy.html`, `terms.html`, `support.html`) — English, written for a no-backend, no-account, offline app. They must be deployed to publicly reachable URLs before submission and the URLs filled into section 0 and App Store Connect. App Privacy label: **Data Not Collected** — only valid if the submitted build contains no analytics/ads SDK and collects nothing; 猫哥 to confirm against the actual build, otherwise update the label and privacy page to match reality.

## 9. App Review Notes (paste into App Store Connect, 1759 characters)

> TonePurge is a local speaker-cleaning utility. It plays precision-tuned tones through the iPhone speaker to help eject water and clear dust/lint. There is no AI, no backend and no account: all audio is generated/played on-device and the app works fully offline. It does not claim to repair physically damaged hardware, and this limitation is stated in the app and in the store description.
> 
> How to test the free flow: on first launch, complete the short onboarding (choose your speaker problem), then tap the large cleaning button on the home screen to run one complete Water Eject session (165 Hz) free of charge — no purchase or trial is required for this session. Please test on a real device with the volume up; the tone is intentionally audible. Use the on-screen Stop control at any time.
> 
> Paywall: after the free session, or when tapping a Pro mode (Dust Clean, Deep Clean, Frequency Sweep, Stereo Test), the paywall appears. It shows all three options on the first screen: Yearly $19.99 with a 3-day free trial (default, Best Value), Weekly $4.99, and Lifetime $34.99 as a one-time purchase with no subscription. Trial terms, auto-renewal and cancellation (iPhone Settings > Subscriptions, at least 24 hours before trial end) are stated on the paywall before purchase. The paywall can be closed with the clearly visible close (×) button in the top corner; closing once may show a single retention offer extending the trial to 7 days, which can also be declined/closed to return to the free app. Restore Purchases is available on the paywall and in Settings. Terms of Use and Privacy Policy links are on the paywall and in Settings.
> 
> No demo account is needed. Subscriptions are auto-renewing; the lifetime option is a one-time non-consumable purchase.

## 10. Developer checklist (fill in before submitting)

- [ ] TonePurge name reservation result + App ID received from ASO colleague (fallback PurgeTone / GrilleTone if taken)
- [ ] Bundle ID + SKU recorded in section 0
- [ ] Primary category Music, secondary Utilities; age rating questionnaire answered (expected 4+)
- [ ] Title/subtitle/keywords verified by ASO colleague against Diandian; overlap + character counts re-checked after any change
- [ ] Three IAP products created (yearly $19.99/3-day trial, weekly $4.99, lifetime $34.99 non-consumable), matching paywall + description
- [ ] 7-day exit-offer configuration verified (section 7) and copy matches
- [ ] Privacy/terms/support pages deployed to public URLs; URLs + support email filled in
- [ ] App Privacy label matches the real build (Data Not Collected only if truly nothing is collected)
- [ ] Icon 1024×1024 uploaded (section 6)
- [ ] Real-device screenshots uploaded (section 5); no iPhone Duo claim unless verified
- [ ] In-app demo social proof replaced with real data or removed
- [ ] Banking/tax already on file from NoteScope — ASO colleague to confirm still valid
- [ ] Review notes (section 9) pasted; free-session and paywall-close/restore paths tested on a real device (猫哥)

## 11. Launch + first-30-days plan

- **Launch day:** ASO colleague starts ranking push on the main term `speaker cleaner` immediately after release; name/subtitle/keywords are frozen until the next version, only promotional text/description/screenshots may change.
- **Daily metrics (Muse records):** impressions, product-page views, downloads, trial starts, paid conversion, revenue, revenue per download, refunds, main-keyword rank.
- **Kill criteria (agreed 2026-12-14):** after 30 days, continue only if `speaker cleaner` reaches top 3 and downloads exceed ~100/day; otherwise stop and switch to antique identifier.
- **Watch:** trial→paid conversion and revenue per download first; subscription-complaint refunds/reviews second. Pricing stays as set for v1 (no price war); revisit only on evidence.

## 12. ASO strength checklist (check before submitting)

- [ ] Name carries the main term: `TonePurge: Speaker Cleaner Hz` (29/30) contains `speaker cleaner` + `hz`; brand token `tone` splits from TonePurge at title head.
- [ ] Subtitle zero repeats: `Free Smart Cleaner for iPhone` (29/30; cleaner repeats the title word to form smart cleaner / free cleaner phrases, other words are head-product high-heat tokens.
- [ ] Keyword field zero repeats, no spaces after commas, no competitor brands: 98/100 chars.
- [ ] Promotional text carries conversion points (modes, safety, annual-or-lifetime choice): 167/170 chars.
- [ ] IAP display names carry searchable words (`water eject`, `dust clean`).
- [ ] Description first lines sell positioning + free first session; no "#1/best", no hardware-repair guarantee, limitation paragraph present.
- [ ] Annual-or-lifetime choice visible in description, screenshot 6 and paywall first screen.
- [ ] Subscriptions/IAP in App Store Connect match copy exactly (prices, 3-day trial, lifetime non-consumable).
- [ ] Category set Music primary / Utilities secondary.
- [ ] No iPhone Duo claim, no fake social proof anywhere in the listing.

---
Source: speaker-cleaner decision and pricing 2026-12-12, naming/ASO criteria and category correction 2026-12-14, store copy draft `sonicclear-store-copy-2026-12-12.md`, structure follows `notescope-app-store-metadata-EN.md`. Main keyword `speaker cleaner` Diandian US 6160/47 (2026-12-12); ASO colleague confirmed 2026-12-14 it is fine to target. Name reservation/App ID pending.
