# Plan

## Design system (Storybook)

### Brand

- Site name: Hojancy
- Figma file: Hojancy-3pageAirbnb — https://www.figma.com/design/mQSZH8vai3MnhGd7zlv1QW/Hojancy-3pageAirbnb?node-id=389-2751&m=dev
- Mood words: [NEEDS CLARIFICATION: Which three mood words describe the look?]

### Token intent

- Main action: [NEEDS CLARIFICATION: What should the main action color be used for?]
- Text: [NEEDS CLARIFICATION: How many text colors do you need, and what for?]
- Notes from the documents: `src/tokens/tokens.css` still holds the kit's SAMPLE colors (source "Design System (샘플)", primary `#0066FF`, all semantic roles marked `inferred`/`synthesized`). Your own Figma colors are not in the kit yet, so `pnpm ds:figma "<node URL>"` has to run first and its Added / Changed lines have to be reported.

### Parts

<!-- The kit has 44 parts, all unchanged starter parts (Status: starter, visual: starter): Accordion, Badge, Breadcrumb, Button, Card, Checkbox, CodeSnippet, ComboBox, ContainedList, ContentSwitcher, DatePicker, Dropdown, FileUploader, Icon, IconButton, InlineLoading, Link, Loading, Modal, MultiSelect, Notification, NumberInput, OverflowMenu, Pagination, Popover, ProgressBar, ProgressIndicator, RadioButton, Search, Select, Skeleton, Slider, StructuredList, Tabs, Tag, Text, TextInput, Textarea, Tile, TimePicker, Toggle, Toggletip, Tooltip, TreeView. Which of them each page uses can only be decided after the three screens are read one by one. -->

| Part | Used for | Stories / FR |
|---|---|---|
| [NEEDS CLARIFICATION: Which kit parts does each page use? This needs the three separate screen links first.] | | |

## Website

### Pages

<!-- Page names must match the pictures saved in my-website/figma/. Only one picture is saved so far: Homework.png, which is the WHOLE canvas, not one screen. -->

| Page | Route | Title | What it's for | Stories / FR |
|---|---|---|---|---|
| Home | / | [NEEDS CLARIFICATION: What is the exact Home page title?] | [NEEDS CLARIFICATION: What is Home for?] | Story 1 / FR-001 |
| ListingDetail | [NEEDS CLARIFICATION: Which address, for example /listing-detail?] | [NEEDS CLARIFICATION: What is the exact Listing Detail page title?] | [NEEDS CLARIFICATION: What is Listing Detail for?] | Story 2 / FR-001 |
| BookingConfirmation | [NEEDS CLARIFICATION: Which address, for example /booking-confirmation?] | [NEEDS CLARIFICATION: What is the exact Booking Confirmation page title?] | [NEEDS CLARIFICATION: What is Booking Confirmation for?] | Story 3 / FR-001 |

### Sections and copy

#### Home (/)

| Section | Parts | Copy (exact words) |
|---|---|---|
| [NEEDS CLARIFICATION: Which sections does Home have, top to bottom?] | [NEEDS CLARIFICATION] | [NEEDS CLARIFICATION: What are the exact words?] |

#### ListingDetail

| Section | Parts | Copy (exact words) |
|---|---|---|
| [NEEDS CLARIFICATION: Which sections does Listing Detail have, top to bottom?] | [NEEDS CLARIFICATION] | [NEEDS CLARIFICATION: What are the exact words?] |

#### BookingConfirmation

| Section | Parts | Copy (exact words) |
|---|---|---|
| [NEEDS CLARIFICATION: Which sections does Booking Confirmation have, top to bottom?] | [NEEDS CLARIFICATION] | [NEEDS CLARIFICATION: What are the exact words?] |

### Data and actions

- [NEEDS CLARIFICATION: For each button or form on the three pages: what happens when it is used, and is the data demo data or real?]

### Pictures

- No picture files exist in `my-assets/images/` (only its README), and no icon files exist in `my-assets/icons/`. So no page can use a picture or a custom icon until you drop those files in and run `pnpm assets`.
