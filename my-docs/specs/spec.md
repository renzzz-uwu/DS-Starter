# Spec: Hojancy

## User stories

<!-- Page names, flow and user were chosen in chat 2026-12-08. The scenarios below use the exact sections and words the student pasted on 2026-12-09, recorded in plan.md → Sections and copy. -->

### Story 1 — Browse stays (Priority: P1)

As a guest looking for a place to stay, I want to browse the stays on the Home page so that I can choose one to open.

Why P1: The Home page is one of the three screens the student asked for.

Acceptance scenarios:

1. Given the guest is on `/` and sees the top nav with `Become a Host`, the category row `All, Homes, Hotels, Experiences, Services` and the hero search fields `Where / Search destinations`, `Check in / Add dates`, `Check out / Add dates`, `Who / Add guests`, When the guest presses `Search`, Then the site goes to `/listing-detail`.
2. Given the guest is on `/` and sees `Explore stays` with the tabs `Hotels, Motel, Guesthouse, Beach` and the five stay cards (`The Aurelia Grand, California`; `Arashiyama Resort, Tokyo`; `Elyrian Oasis Retreat, Switzerland`; `The Sovereign Palace, London`; `Studio 42 Boutique, Paris`), each with location, dates, rating, price per night and a heart save icon, When the guest opens a stay card or its heart, Then the site goes to `/listing-detail`.
3. Given the guest is on `/` and sees `Your reservation` with `Tiny house, tiny farm` and `Reservation code: H4M8XPLQ2V`, When the guest opens it, Then the site goes to `/booking-confirmation`.

### Story 2 — Open one stay (Priority: P1)

As a guest looking for a place to stay, I want to open one stay's Listing Detail page so that I can decide whether to book it.

Why P1: The Listing Detail page is one of the three screens the student asked for.

Acceptance scenarios:

1. Given the guest arrives at `/listing-detail` from Home, When the guest reads the page, Then they see the h1 `Camille's Guesthouse, Paris`, the header search bar `Anywhere, Any week, Add guests`, `Share`, `Save`, the 5-photo gallery with `Show all photos`, `Studio 42 Boutique, Paris` with `2 guests · 1 bedroom · 1 bed · 1 bathroom` and the `Bedroom` / `Bathroom` rooms, the `Guest favourite` block with `4.90 (567 reviews)` and its highlights, and the description and house-rules block with `Show more`.
2. Given the guest reads the booking card showing `$599 $440 night`, `★ 4.90 · 567 reviews`, `Check-in (25/12/2026)`, `Check-out (30/12/2026)`, `Guests (1 guest)`, `You won't be charged yet` and the price lines `440 x 5 nights ($2,200)`, `Long-stay discount (-$400)`, `Cleaning fee ($100)`, `Service fee ($0)`, `Total before taxes ($1,900)`, When the guest presses `Reserve`, Then the site goes to `/booking-confirmation`.

### Story 3 — Confirm a booking (Priority: P1)

As a guest looking for a place to stay, I want to see the Booking Confirmation page so that I know the booking is confirmed.

Why P1: The Booking Confirmation page is one of the three screens the student asked for.

Acceptance scenarios:

1. Given the guest pressed `Reserve` on `/listing-detail`, When `/booking-confirmation` opens, Then the guest sees the h1 `Booking confirmed` and the summary card with `Studio 42 Boutique, Paris`, `★ 4.98 (567) · Guest favourite`, `Free cancellation (Cancel before 21 January for a full refund. Full policy)`, `Dates (25–30 Dec 2026)`, `Guests (1 adult)`, `5 nights x $453 = $1,865`, `Total GBP $1,865`, `Price breakdown` and `Reservation code: H4M8XPLQ2V`.
2. Given the guest is on `/booking-confirmation`, When the guest reads `Details & Host information`, Then they see `Check-in (Fri, 25 Dec 2026 · After 3:00 PM)`, `Check-out (Wed, 30 Dec 2026 · Before 11:00 AM)`, `Address (14 Rue des Francs-Bourgeois, Le Marais, Paris)`, `Hosted by Camille` and `Self check-in with smart lock · Access code will be sent 24 hours before arrival`.
3. Given the guest is on `/booking-confirmation`, When the guest presses the back arrow `←`, Then the site goes to `/listing-detail`.

## Edge cases

- None in this build (student, 2026-12-09). The three pages always render their fixed demo content, so there is no empty list, failed search or error state to design. Recorded in `constitution.md` → Out of scope.

## Functional requirements

- FR-001: The site MUST show three pages: Home at `/`, Listing Detail at `/listing-detail` and Booking Confirmation at `/booking-confirmation`.
- FR-002: The site MUST show, with the student's exact words: the Home nav, category row, hero search and `Search`; `Your reservation`; `Explore stays` with its tabs and five stay cards; `Inspiration for future gateways` with its tabs, destination grid, `Show more`, the footer columns `Support, Hosting, Airbnb` and the legal bar; the Listing Detail header, gallery, room facts, `Guest favourite`, description and house rules, and the booking card with `Reserve`; and the Booking Confirmation summary card, `Details & Host information`, and the shared inspiration and footer block.
- FR-003: Users MUST be able to move between the three pages with real links: Home → Listing Detail (search, stay card, heart), Listing Detail → Booking Confirmation (`Reserve`), Booking Confirmation → Listing Detail (back arrow), and the footer/`Show more` links back to `/`. No button is used for navigation.
- FR-004: All content MUST be fixed demo data in the page files — no accounts, no payments, no host tools.

## Key entities

- Listing: name (`Studio 42 Boutique, Paris`; the Detail h1 is `Camille's Guesthouse, Paris`), location (`Paris`, and `California`, `Tokyo`, `Switzerland`, `London` for the other cards), capacity (`2 guests · 1 bedroom · 1 bed · 1 bathroom`), rating (`4.90`, `567 reviews`), price per night (`$599`, discounted `$440`), host (`S.C.`, Superhost, 6 years hosting; `Hosted by Camille`), rooms (`Bedroom`, `Bathroom`), amenities (`Smart TV`, `free Wi-Fi`, `Netflix host account available`), social (`Instagram @camille_c_paris`).
- Booking: reservation code (`H4M8XPLQ2V`), dates (`25/12/2026` → `30/12/2026`; `25–30 Dec 2026`), guests (`1 guest` / `1 adult`), price lines (`440 x 5 nights ($2,200)`, `Long-stay discount (-$400)`, `Cleaning fee ($100)`, `Service fee ($0)`, `Total before taxes ($1,900)`, `5 nights x $453 = $1,865`, `Total GBP $1,865`), cancellation (`Cancel before 21 January for a full refund`), address (`14 Rue des Francs-Bourgeois, Le Marais, Paris`), check-in/out times (`After 3:00 PM`, `Before 11:00 AM`), entry (`Self check-in with smart lock`).
- Destination: name only (`Washington`, `West Palm Beach`, `Savannah`, `Manhattan`, `Kansas City`, `Destin`, `Amsterdam`, `St. Petersburg`, `Las Vegas`, `Cartagena`, `Milan`, `Pocono Mountains`, `Sacramento`, `Jersey City`, `Broken Bow`, `Osaka`, `Sarasota`).

Note: the student's price lines are internally inconsistent (`$440 × 5 = $2,200` while `Total before taxes` is `$1,900`, and Booking Confirmation says `$453` × 5 = `$1,865`). They are recorded verbatim as given; no value is recalculated or corrected.

## Success criteria

- SC-001: A guest can go Home → Listing Detail → Booking Confirmation with real links, and each page renders its sections with the student's exact words using approved kit parts (student, 2026-12-09).

## Clarifications

### Session 2026-12-08

- Q: Are the kit's checks on? → A: Yes, the "[Kit checks on]" marker is present (chosen in chat).
- Q: What is the website called? → A: Hojancy (chosen in chat).
- Q: What is this website for, in one sentence? → A: Guests browse stays, open one stay, and confirm a booking (chosen in chat).
- Q: Who are the main users? → A: Guests looking for a place to stay (chosen in chat).
- Q: Your Figma link is the whole canvas, so only one combined picture was saved. How should the three pages be handled? → A: Three separate screen links, one per page, will be pasted in the chat (chosen in chat).
- Q: How should the website talk? → A: Short and friendly (chosen in chat).
- Q: What must this website NOT do? → A: Demo only — no real payments, no accounts, no host tools (chosen in chat).
- Q: Which addresses should the two new pages use? → A: /listing-detail and /booking-confirmation (chosen in chat).

### Session 2026-12-09

- Q: The exact words for the three pages must come from you. How do you want to supply them? → A: The student pasted every heading, label, button and price line for all three pages; recorded verbatim in plan.md → Sections and copy (chosen in chat).
- Q: Which kit parts should the three pages use? → A: "You pick parts to match my sections" (chosen in chat) — the proposal is in plan.md → Parts and is confirmed with the page plan.
- Q: Is the site's data demo data or real? → A: "Demo data only" (chosen in chat).
- Q: What should count as the site working? → A: "A guest can go Home → Listing Detail → Booking Confirmation" (chosen in chat).
- Q: constitution.md needs your 3–5 site principles. → A: "Use my three recorded decisions" (chosen in chat) — see Principles.
- Q: What are the three mood words? → A: "Leave it out for now" (chosen in chat).
- Q: What happens when something goes wrong or there is nothing to show? → A: "None in this build — out of scope" (chosen in chat).
- Q: What is the main action color for, and how many text colors? → A: "Use my approved palette roles" (chosen in chat) — primary red for Search and Reserve; text and text-secondary for body and supporting lines.
- Q: Three screen links? → A: Home 389-2752, Listing Detail 812-393, Booking Confirmation 812-1056; pictures saved by `pnpm web:figma` on 2026-12-09.
