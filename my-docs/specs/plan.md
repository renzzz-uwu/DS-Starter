# Plan

## Design system (Storybook)

### Brand

- Site name: Hojancy
- Figma file: Hojancy-3pageAirbnb (`mQSZH8vai3MnhGd7zlv1QW`). Screens saved 2026-12-09: Home `389-2752` (1440×3416), Listing Detail `812-393` (1440×3601), Booking Confirmation `812-1056` (1440×2234) → `my-website/figma/Home.png`, `ListingDetail.png`, `BookingConfirmation.png`.
- Mood words: none recorded. Student chose "Leave it out for now" (2026-12-09); the look comes from the three Figma screens and the approved palette.

### Token intent

- Main action: the approved primary red `#D33753` (`--color-primary`) — Search on Home and Reserve on Listing Detail.
- Text: two colors. `--color-text` `#222222` for headings and body; `--color-text-secondary` `#717171` for supporting lines (dates, ratings, price breakdown, legal bar).
- Notes from the documents: the kit's sample colors are gone. The student's palette is imported and approved (`docs/plans/tokens.md` revision 1, applied 2026-12-08): 22 semantic roles, gradients for the icon button, plus the three ServiceTab roles (2026-12-09).

### Parts

| Part | Used for | Stories / FR |
|---|---|---|
| Text | every h1, heading, paragraph, label and legal line | all pages |
| Link | footer columns, "Learn more about cancellation", "Full policy", "Report this listing", "Show more", destination names | all pages |
| Button | Search (Home), Reserve (Listing Detail) | FR-002 |
| Search | hero search bar fields (Where / Check in / Check out / Who) and the Detail header bar | FR-002 |
| Tabs | category tab rows ("Hotels, Motel, Guesthouse, Beach"; "Popular, Arts & culture, …") | FR-002 |
| Tag | category chips and the "Guest favourite" / Superhost markers | FR-002 |
| Card or Tile | the five stay cards and the destination/rental-type grid | FR-002 |
| StructuredList | price breakdown, Details, Host information, Entry info | FR-002 |
| Icon / IconButton | heart save on stay cards, back arrow on Booking Confirmation, magnifier in Search | FR-002 — **changed parts, need the student's `pnpm ds:review`** |
| ServiceTab | the Home category row (All, Homes, Hotels, Experiences, Services) | FR-002 — **changed part, needs `pnpm ds:review ServiceTab`** |

## Website

### Pages

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | Start Your Trip with Airbnb | Browse stays and open one | Story 1 / FR-001, FR-002 |
| ListingDetail | /listing-detail | Camille's Guesthouse, Paris | Read one stay and reserve it | Story 2 / FR-001, FR-002 |
| BookingConfirmation | /booking-confirmation | Booking confirmed | See the booking is confirmed | Story 3 / FR-001, FR-002 |

### Sections and copy

Exact words from the student, 2026-12-09. Route targets are the student's.

#### Home (/)

1. **Top nav & hero search bar** — `Become a Host`; category row `All, Homes, Hotels, Experiences, Services`; search fields `Where / Search destinations`, `Check in / Add dates`, `Check out / Add dates`, `Who / Add guests`; `Search` (magnifying glass) → `/listing-detail` (or filtered results).
2. **Your reservation** — `Tiny house, tiny farm`; `Reservation code: H4M8XPLQ2V`; no button → `/booking-confirmation`.
3. **Explore stays** — category tabs `Hotels, Motel, Guesthouse, Beach`; stay cards with title, location, dates, rating, price per night and a heart save icon: `The Aurelia Grand, California`; `Arashiyama Resort, Tokyo`; `Elyrian Oasis Retreat, Switzerland`; `The Sovereign Palace, London`; `Studio 42 Boutique, Paris`; stay card / heart → `/listing-detail`.
4. **Inspiration for future gateways** — category tabs `Popular, Arts & culture, Beach, Mountains, Outdoors, Things to do, Travel tips & inspiration, Airbnb-friendly apartments`; destination/rental-type grid `Washington, West Palm Beach, Savannah, Manhattan, Kansas City, Destin, Amsterdam, St. Petersburg, Las Vegas, Cartagena, Milan, Pocono Mountains, Sacramento, Jersey City, Broken Bow, Osaka, Sarasota`; `Show more`; footer columns `Support, Hosting, Airbnb` and the bottom legal/locale bar → `/`.

#### ListingDetail (/listing-detail)

1. **Top header, title & photo gallery** — search bar `Anywhere, Any week, Add guests`; `Become a Host`; `Share`; `Save`; 5-photo gallery with `Show all photos` → `/listing-detail`.
2. **Studio 42 Boutique, Paris** — `2 guests · 1 bedroom · 1 bed · 1 bathroom`; Rooms: `Bedroom (1 queen bed, desk, lamp...)`, `Bathroom (Bathtub, sink, mirror...)`.
3. **Guest favourite** — `One of the most loved homes on Airbnb, according to guests`; rating `4.90 (567 reviews)`; highlights `Top 10% of homes`, `Near Ansech Beach`, `Roomy kitchen & full kitchen`, `Guests praise the check-in/host`, `Hosted by S.C. (Superhost · 6 years hosting)`, `Learn more about cancellation`.
4. **Listing description & house rules** — `Instagram @camille_c_paris`; `This is 'Camille's Guesthouse', located on the way to Le Marais...`; `Check-in and check-out time (Check-in 16:00 / Check-out 11:00...)`; `Guest spaces/Facilities (Smart TV, free Wi-Fi, Netflix host account available)`; `Show more` → `/listing-detail`.
5. **Booking card** — `$599 $440 night`; `★ 4.90 · 567 reviews`; `Check-in (25/12/2026)`, `Check-out (30/12/2026)`, `Guests (1 guest)`; `You won't be charged yet`; `440 x 5 nights ($2,200)`, `Long-stay discount (-$400)`, `Cleaning fee ($100)`, `Service fee ($0)`, `Total before taxes ($1,900)`; `Report this listing`; `Reserve` → `/booking-confirmation`.
6. **Inspiration for future gateways & Footer** — same category tabs, destination grid, `Show more`, `Support / Hosting / Airbnb` links, `© 2026 Airbnb, Inc.` → `/`.

Note: section 2's heading is `Studio 42 Boutique, Paris` while the page h1 is `Camille's Guesthouse, Paris` — both are the student's words, kept verbatim.

#### BookingConfirmation (/booking-confirmation)

1. **Booking summary card** — `Studio 42 Boutique, Paris`; `★ 4.98 (567) · Guest favourite`; `Free cancellation (Cancel before 21 January for a full refund. Full policy)`; `Dates (25–30 Dec 2026)`; `Guests (1 adult)`; price details `5 nights x $453 = $1,865`, `Total GBP $1,865`, `Price breakdown`; `Reservation code: H4M8XPLQ2V`; back arrow `←`, `Full policy`, `Price breakdown` → `/listing-detail` (or `/booking-confirmation`).
2. **Details & Host information** — Details: `Check-in (Fri, 25 Dec 2026 · After 3:00 PM)`, `Check-out (Wed, 30 Dec 2026 · Before 11:00 AM)`, `Address (14 Rue des Francs-Bourgeois, Le Marais, Paris)`; `Hosted by Camille`; `Self check-in with smart lock · Access code will be sent 24 hours before arrival`.
3. **Inspiration for future gateways & Footer** — same category tabs, destination grid, `Show more`, `Support / Hosting / Airbnb` links, `© 2026 Airbnb, Inc.` → `/`.

### Data and actions

- All data is demo data (student, 2026-12-09): fixed listings, one fixed reservation (`H4M8XPLQ2V`), fixed prices and dates in the page files. No accounts, no payments, no host tools.
- `Search` (Home) and `Reserve` (Listing Detail) navigate to the confirmed routes; they do not call a service. Stay cards and the heart save link to `/listing-detail`. `Show more` and footer links stay on `/`. The back arrow on Booking Confirmation goes to `/listing-detail`.

### Pictures

- `my-assets/images/` holds `all`, `homes`, `hotels`, `experiences`, `services` (the ServiceTab illustrations, 48×48) and three unused `status*` bitmaps. **No stay photo, gallery photo, destination photo or host avatar exists**, so the five-photo gallery, stay-card images and destination-grid images are planned **without pictures** — never invented, generated, downloaded or substituted.
