# Constitution

## Project

- Name: Hojancy
- In one sentence: A website where guests browse stays, open one stay, and confirm a booking.

## Audience

- Main users: Guests looking for a place to stay
- What they want to do: Browse stays, open one stay, and confirm a booking.

## Principles

1. Every word on the site comes from my documents or my answers — nothing invented (student, 2026-12-09).
2. Only approved kit parts are used; no new UI libraries and no copies of them (student, 2026-12-09).
3. All data is demo data — no accounts, no payments, no host tools (student, 2026-12-09).

## Voice and tone

- Short and friendly: plain words, short sentences, warm (student, 2026-12-08).

## Look and feel

- Figma file: Hojancy-3pageAirbnb (`mQSZH8vai3MnhGd7zlv1QW`). Three 1440px screens saved 2026-12-09 from nodes 389-2752 (Home), 812-393 (Listing Detail) and 812-1056 (Booking Confirmation) into `my-website/figma/`.
- Mood words: none recorded — the student chose "Leave it out for now" (2026-12-09). The look comes from the three screens and the approved palette (`docs/plans/tokens.md` revision 1).
- Colors: the main action is the approved primary red `#D33753`; body text is `#222222` and supporting lines are `#717171` (student, 2026-12-09).
- Notes from the documents: the kit's sample colors are gone; the student's palette is imported and all 16 base roles plus the three ServiceTab roles are applied.

## Out of scope

- No real payments, no sign-in or accounts, no host-side tools — demo data only (student, 2026-12-08).
- No error, empty or "nothing to show" states in this build: the three pages always render their fixed demo content (student, 2026-12-09).
- No pictures that do not already exist in `my-assets/images`: no stay photos, gallery photos, destination images or host avatars are invented, generated, downloaded or substituted.
- Only the three desktop pages at 1440px; no extra pages and no breakpoint the source does not define.

## Kit rules

These come from the starter kit. Don't change them.

- Build pages from the kit's parts: unchanged starter parts, or parts you changed and checked with `pnpm ds:review`.
- Use only design tokens from Figma. No made-up colors, sizes or fonts.
- Never invent facts. If something is missing, ask.
