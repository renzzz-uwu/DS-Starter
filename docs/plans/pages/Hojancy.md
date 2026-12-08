---
kind: page
site: Hojancy
revision: 4
status: approved
source_ref: my-docs/specs/plan.md; my-docs/specs/spec.md; my-website/figma/Home.png (node 389-2752, 1440x3416, saved 2026-12-09); my-website/figma/ListingDetail.png (node 812-393, 1440x3601, saved 2026-12-09); my-website/figma/BookingConfirmation.png (node 812-1056, 1440x2234, saved 2026-12-09)
facts_complete: true
open_questions: 0
---

# Website assembly plan

Three desktop pages at 1440px. Every word below comes from `my-docs/specs/plan.md` → Sections and copy, which the student pasted on 2026-12-09. No copy, price, date or name is invented. All data is fixed demo data. No pictures are used: `my-assets/images` holds only the five ServiceTab illustrations and three unused bitmaps, so no stay photo, gallery photo, destination image or host avatar exists and none is invented, generated or downloaded.

Revision 3 is a format revision only: every part item now carries the required `"states": ["default"]` list, and the two flex layouts are written with CSS property spelling (`flex-wrap`, `align-items`). No page, route, section, part, prop, word or layout value changed.

Revision 4 adds Home's missing main heading: a new first section `hero-title` holding one Text `h1` with the words `Start Your Trip with Airbnb`, so all three pages now have exactly one h1 each. No other page, route, section, part, prop or word changes.

```page-spec
{
  "title": "Hojancy",
  "locale": "en",
  "catalog": {
    "Text": {"codeHash":"6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7","cssHash":"3324044cee78fc329d9cb2df9e9a6eeb153eef8c25f168a79ff797f875a43b5d","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"03c489663cf16a1a9735fba1e579099c7ddaf754de2180316e4ad1e327b6f32e"},
    "Link": {"codeHash":"9f173f62eeda46e00879a04169e253ca60ed733bdb9a40abd07a84319c6b7206","cssHash":"b366b4d82603603d34e33c7733be2185ef0f163c1b6da7f22616a14a7a9b48bc","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"03c489663cf16a1a9735fba1e579099c7ddaf754de2180316e4ad1e327b6f32e"},
    "Button": {"codeHash":"c08f05ffb88e39fd5c8a4dc662abe12a530c0549c793f12aa23e825629c0d26a","cssHash":"d0b00eb69004d8d44e1e4a9e4163b675aa6320c5791a55b4deb8b10556cdf233","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"03c489663cf16a1a9735fba1e579099c7ddaf754de2180316e4ad1e327b6f32e"},
    "Search": {"codeHash":"3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39","cssHash":"5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77","dependencyHash":"0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a","tokensHash":"03c489663cf16a1a9735fba1e579099c7ddaf754de2180316e4ad1e327b6f32e"},
    "DatePicker": {"codeHash":"f8d44980c7c85f442acb9b15d217dddbdeb125ad385e95f94cbb3fbff9929dff","cssHash":"ec5614ed566fd36a95df8506a29ba747ad072df296b81e8a4e2ccccf193fb40f","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"03c489663cf16a1a9735fba1e579099c7ddaf754de2180316e4ad1e327b6f32e"},
    "Select": {"codeHash":"3008687e41858a183159a28175415767cf8b48e09041d302d39641785134965c","cssHash":"f2fef4fdb86774cd1490e70a3c992329e0d93752ba4f079dc39cca7af268c9cd","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"03c489663cf16a1a9735fba1e579099c7ddaf754de2180316e4ad1e327b6f32e"},
    "Tag": {"codeHash":"6942312f4c3e594dccfb359cd3a1a35588dcb9cd3817995dc4db473ba9b3a74b","cssHash":"a409b276e70a6b728991eadcc194764fd530b1abfbb1002bad4971885d816292","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"03c489663cf16a1a9735fba1e579099c7ddaf754de2180316e4ad1e327b6f32e"},
    "Tile": {"codeHash":"e24b336b4990f4656b9fedfa1383c65fbcc844a9fb4b6c9576c814876150ec51","cssHash":"8f1cc36dcd38fcae79b9245961b46325495f46df43e1f0fd7792fb79f8e33140","dependencyHash":"46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de","tokensHash":"03c489663cf16a1a9735fba1e579099c7ddaf754de2180316e4ad1e327b6f32e"},
    "StructuredList": {"codeHash":"11f2c03b1ebfec9adbc383fd2634e909762deff099dddeb8da5ca05d9ff2aae5","cssHash":"3e37e77b59716514f16b4a9cfbc9c29765f7b29c31edb1e52e21c4ffac29ce4b","dependencyHash":"dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894","tokensHash":"03c489663cf16a1a9735fba1e579099c7ddaf754de2180316e4ad1e327b6f32e"}
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "title": "Start Your Trip with Airbnb",
      "evidence": "my-website/figma/Home.png from Figma node 389-2752 (1440x3416), saved 2026-12-09; copy from my-docs/specs/plan.md Sections and copy (student, 2026-12-09)",
      "responsive": "Source is a single 1440px desktop frame. No other breakpoint is defined in the source, so no media entries are declared.",
      "sections": [
        {"id":"hero-title","items":[
          {"id":"hero-heading","component":"Text","props":{"as":"h1","variant":"title"},"children":["Start Your Trip with Airbnb"],"states":["default"]}
        ]},
        {"id":"nav-hero","items":[
          {"id":"become-host","component":"Text","props":{"as":"span"},"children":["Become a Host"],"states":["default"]},
          {"id":"cat-all","component":"Tag","props":{},"children":["All"],"states":["default"]},
          {"id":"cat-homes","component":"Tag","props":{},"children":["Homes"],"states":["default"]},
          {"id":"cat-hotels","component":"Tag","props":{},"children":["Hotels"],"states":["default"]},
          {"id":"cat-experiences","component":"Tag","props":{},"children":["Experiences"],"states":["default"]},
          {"id":"cat-services","component":"Tag","props":{},"children":["Services"],"states":["default"]},
          {"id":"hero-where","component":"Search","props":{"label":"Where","placeholder":"Search destinations","size":"lg"},"states":["default"]},
          {"id":"hero-checkin","component":"DatePicker","props":{"label":"Check in","helperText":"Add dates"},"states":["default"]},
          {"id":"hero-checkout","component":"DatePicker","props":{"label":"Check out","helperText":"Add dates"},"states":["default"]},
          {"id":"hero-who","component":"Select","props":{"label":"Who","placeholder":"Add guests","items":[{"value":"1","label":"1 guest"}]},"states":["default"]},
          {"id":"hero-search-go","component":"Link","props":{"href":"/listing-detail"},"children":["Search"],"states":["default"]}
        ]},
        {"id":"your-reservation","items":[
          {"id":"reservation-heading","component":"Text","props":{"as":"h2","variant":"title"},"children":["Your reservation"],"states":["default"]},
          {"id":"reservation-card","component":"Tile","props":{"variant":"clickable","href":"/booking-confirmation"},"children":[
            {"id":"reservation-title","component":"Text","props":{"as":"p"},"children":["Tiny house, tiny farm"],"states":["default"]},
            {"id":"reservation-code","component":"Text","props":{"as":"p","tone":"secondary"},"children":["Reservation code: H4M8XPLQ2V"],"states":["default"]}
          ],"states":["default"]}
        ]},
        {"id":"explore-stays","items":[
          {"id":"explore-heading","component":"Text","props":{"as":"h2","variant":"title"},"children":["Explore stays"],"states":["default"]},
          {"id":"explore-cat-hotels","component":"Tag","props":{},"children":["Hotels"],"states":["default"]},
          {"id":"explore-cat-motel","component":"Tag","props":{},"children":["Motel"],"states":["default"]},
          {"id":"explore-cat-guesthouse","component":"Tag","props":{},"children":["Guesthouse"],"states":["default"]},
          {"id":"explore-cat-beach","component":"Tag","props":{},"children":["Beach"],"states":["default"]},
          {"id":"stay-aurelia","component":"Tile","props":{"variant":"clickable","href":"/listing-detail"},"children":[
            {"id":"stay-aurelia-title","component":"Text","props":{"as":"p"},"children":["The Aurelia Grand"],"states":["default"]},
            {"id":"stay-aurelia-place","component":"Text","props":{"as":"p","tone":"secondary"},"children":["California"],"states":["default"]}
          ],"states":["default"]},
          {"id":"stay-arashiyama","component":"Tile","props":{"variant":"clickable","href":"/listing-detail"},"children":[
            {"id":"stay-arashiyama-title","component":"Text","props":{"as":"p"},"children":["Arashiyama Resort"],"states":["default"]},
            {"id":"stay-arashiyama-place","component":"Text","props":{"as":"p","tone":"secondary"},"children":["Tokyo"],"states":["default"]}
          ],"states":["default"]},
          {"id":"stay-elyrian","component":"Tile","props":{"variant":"clickable","href":"/listing-detail"},"children":[
            {"id":"stay-elyrian-title","component":"Text","props":{"as":"p"},"children":["Elyrian Oasis Retreat"],"states":["default"]},
            {"id":"stay-elyrian-place","component":"Text","props":{"as":"p","tone":"secondary"},"children":["Switzerland"],"states":["default"]}
          ],"states":["default"]},
          {"id":"stay-sovereign","component":"Tile","props":{"variant":"clickable","href":"/listing-detail"},"children":[
            {"id":"stay-sovereign-title","component":"Text","props":{"as":"p"},"children":["The Sovereign Palace"],"states":["default"]},
            {"id":"stay-sovereign-place","component":"Text","props":{"as":"p","tone":"secondary"},"children":["London"],"states":["default"]}
          ],"states":["default"]},
          {"id":"stay-studio42","component":"Tile","props":{"variant":"clickable","href":"/listing-detail"},"children":[
            {"id":"stay-studio42-title","component":"Text","props":{"as":"p"},"children":["Studio 42 Boutique"],"states":["default"]},
            {"id":"stay-studio42-place","component":"Text","props":{"as":"p","tone":"secondary"},"children":["Paris"],"states":["default"]}
          ],"states":["default"]}
        ]},
        {"id":"inspiration","items":[
          {"id":"insp-heading","component":"Text","props":{"as":"h2","variant":"title"},"children":["Inspiration for future gateways"],"states":["default"]},
          {"id":"insp-popular","component":"Tag","props":{},"children":["Popular"],"states":["default"]},
          {"id":"insp-arts","component":"Tag","props":{},"children":["Arts & culture"],"states":["default"]},
          {"id":"insp-beach","component":"Tag","props":{},"children":["Beach"],"states":["default"]},
          {"id":"insp-mountains","component":"Tag","props":{},"children":["Mountains"],"states":["default"]},
          {"id":"insp-outdoors","component":"Tag","props":{},"children":["Outdoors"],"states":["default"]},
          {"id":"insp-things","component":"Tag","props":{},"children":["Things to do"],"states":["default"]},
          {"id":"insp-tips","component":"Tag","props":{},"children":["Travel tips & inspiration"],"states":["default"]},
          {"id":"insp-apartments","component":"Tag","props":{},"children":["Airbnb-friendly apartments"],"states":["default"]},
          {"id":"dest-washington","component":"Link","props":{"href":"/"},"children":["Washington"],"states":["default"]},
          {"id":"dest-westpalm","component":"Link","props":{"href":"/"},"children":["West Palm Beach"],"states":["default"]},
          {"id":"dest-savannah","component":"Link","props":{"href":"/"},"children":["Savannah"],"states":["default"]},
          {"id":"dest-manhattan","component":"Link","props":{"href":"/"},"children":["Manhattan"],"states":["default"]},
          {"id":"dest-kansascity","component":"Link","props":{"href":"/"},"children":["Kansas City"],"states":["default"]},
          {"id":"dest-destin","component":"Link","props":{"href":"/"},"children":["Destin"],"states":["default"]},
          {"id":"dest-amsterdam","component":"Link","props":{"href":"/"},"children":["Amsterdam"],"states":["default"]},
          {"id":"dest-stpetersburg","component":"Link","props":{"href":"/"},"children":["St. Petersburg"],"states":["default"]},
          {"id":"dest-lasvegas","component":"Link","props":{"href":"/"},"children":["Las Vegas"],"states":["default"]},
          {"id":"dest-cartagena","component":"Link","props":{"href":"/"},"children":["Cartagena"],"states":["default"]},
          {"id":"dest-milan","component":"Link","props":{"href":"/"},"children":["Milan"],"states":["default"]},
          {"id":"dest-pocono","component":"Link","props":{"href":"/"},"children":["Pocono Mountains"],"states":["default"]},
          {"id":"dest-sacramento","component":"Link","props":{"href":"/"},"children":["Sacramento"],"states":["default"]},
          {"id":"dest-jerseycity","component":"Link","props":{"href":"/"},"children":["Jersey City"],"states":["default"]},
          {"id":"dest-brokenbow","component":"Link","props":{"href":"/"},"children":["Broken Bow"],"states":["default"]},
          {"id":"dest-osaka","component":"Link","props":{"href":"/"},"children":["Osaka"],"states":["default"]},
          {"id":"dest-sarasota","component":"Link","props":{"href":"/"},"children":["Sarasota"],"states":["default"]},
          {"id":"insp-showmore","component":"Link","props":{"href":"/"},"children":["Show more"],"states":["default"]}
        ]},
        {"id":"footer","items":[
          {"id":"footer-support","component":"Text","props":{"as":"h3"},"children":["Support"],"states":["default"]},
          {"id":"footer-hosting","component":"Text","props":{"as":"h3"},"children":["Hosting"],"states":["default"]},
          {"id":"footer-airbnb","component":"Text","props":{"as":"h3"},"children":["Airbnb"],"states":["default"]},
          {"id":"footer-legal","component":"Text","props":{"as":"p","tone":"secondary"},"children":["© 2026 Airbnb, Inc."],"states":["default"]}
        ]}
      ],
      "layout": {"root":{"display":"grid","gap":"calc(var(--spacing) * 10)"},"hero-title":{"display":"grid"},"nav-hero":{"display":"flex","flex-wrap":"wrap","gap":"calc(var(--spacing) * 3)","align-items":"center"},"explore-stays":{"display":"grid","gap":"calc(var(--spacing) * 4)"},"inspiration":{"display":"grid","gap":"calc(var(--spacing) * 3)"},"footer":{"display":"grid","gap":"calc(var(--spacing) * 3)"}},
      "media": []
    },
    {
      "name": "ListingDetail",
      "path": "/listing-detail",
      "title": "Camille's Guesthouse, Paris",
      "evidence": "my-website/figma/ListingDetail.png from Figma node 812-393 (1440x3601), saved 2026-12-09; copy from my-docs/specs/plan.md (student, 2026-12-09)",
      "responsive": "Source is a single 1440px desktop frame; no other breakpoint is defined, so no media entries are declared.",
      "sections": [
        {"id":"detail-header","items":[
          {"id":"detail-search","component":"Search","props":{"label":"Search","placeholder":"Anywhere"},"states":["default"]},
          {"id":"detail-week","component":"DatePicker","props":{"label":"Any week"},"states":["default"]},
          {"id":"detail-guests","component":"Select","props":{"label":"Guests","placeholder":"Add guests","items":[{"value":"1","label":"1 guest"}]},"states":["default"]},
          {"id":"detail-become-host","component":"Text","props":{"as":"span"},"children":["Become a Host"],"states":["default"]},
          {"id":"detail-share","component":"Link","props":{"href":"/listing-detail"},"children":["Share"],"states":["default"]},
          {"id":"detail-save","component":"Link","props":{"href":"/listing-detail"},"children":["Save"],"states":["default"]},
          {"id":"detail-showall","component":"Link","props":{"href":"/listing-detail"},"children":["Show all photos"],"states":["default"]}
        ]},
        {"id":"detail-facts","items":[
          {"id":"detail-h1","component":"Text","props":{"as":"h1","variant":"title"},"children":["Camille's Guesthouse, Paris"],"states":["default"]},
          {"id":"detail-subheading","component":"Text","props":{"as":"h2"},"children":["Studio 42 Boutique, Paris"],"states":["default"]},
          {"id":"detail-capacity","component":"Text","props":{"as":"p","tone":"secondary"},"children":["2 guests · 1 bedroom · 1 bed · 1 bathroom"],"states":["default"]},
          {"id":"detail-bedroom","component":"Text","props":{"as":"p"},"children":["Bedroom (1 queen bed, desk, lamp...)"],"states":["default"]},
          {"id":"detail-bathroom","component":"Text","props":{"as":"p"},"children":["Bathroom (Bathtub, sink, mirror...)"],"states":["default"]}
        ]},
        {"id":"guest-favourite","items":[
          {"id":"fav-heading","component":"Text","props":{"as":"h2","variant":"title"},"children":["Guest favourite"],"states":["default"]},
          {"id":"fav-line","component":"Text","props":{"as":"p"},"children":["One of the most loved homes on Airbnb, according to guests"],"states":["default"]},
          {"id":"fav-rating","component":"Text","props":{"as":"p","tone":"secondary"},"children":["4.90 (567 reviews)"],"states":["default"]},
          {"id":"fav-top10","component":"Tag","props":{},"children":["Top 10% of homes"],"states":["default"]},
          {"id":"fav-beach","component":"Tag","props":{},"children":["Near Ansech Beach"],"states":["default"]},
          {"id":"fav-kitchen","component":"Tag","props":{},"children":["Roomy kitchen & full kitchen"],"states":["default"]},
          {"id":"fav-checkin","component":"Tag","props":{},"children":["Guests praise the check-in/host"],"states":["default"]},
          {"id":"fav-host","component":"Tag","props":{},"children":["Hosted by S.C. (Superhost · 6 years hosting)"],"states":["default"]},
          {"id":"fav-cancellation","component":"Link","props":{"href":"/listing-detail","variant":"inline"},"children":["Learn more about cancellation"],"states":["default"]}
        ]},
        {"id":"description-rules","items":[
          {"id":"desc-heading","component":"Text","props":{"as":"h2","variant":"title"},"children":["Listing description & house rules"],"states":["default"]},
          {"id":"desc-instagram","component":"Text","props":{"as":"p","tone":"secondary"},"children":["Instagram @camille_c_paris"],"states":["default"]},
          {"id":"desc-body","component":"Text","props":{"as":"p"},"children":["This is 'Camille's Guesthouse', located on the way to Le Marais..."],"states":["default"]},
          {"id":"desc-times","component":"Text","props":{"as":"p"},"children":["Check-in and check-out time (Check-in 16:00 / Check-out 11:00...)"],"states":["default"]},
          {"id":"desc-facilities","component":"Text","props":{"as":"p"},"children":["Guest spaces/Facilities (Smart TV, free Wi-Fi, Netflix host account available)"],"states":["default"]},
          {"id":"desc-showmore","component":"Link","props":{"href":"/listing-detail"},"children":["Show more"],"states":["default"]}
        ]},
        {"id":"booking-card","items":[
          {"id":"book-price","component":"Text","props":{"as":"p"},"children":["$599 $440 night"],"states":["default"]},
          {"id":"book-rating","component":"Text","props":{"as":"p","tone":"secondary"},"children":["★ 4.90 · 567 reviews"],"states":["default"]},
          {"id":"book-checkin","component":"Text","props":{"as":"p"},"children":["Check-in (25/12/2026)"],"states":["default"]},
          {"id":"book-checkout","component":"Text","props":{"as":"p"},"children":["Check-out (30/12/2026)"],"states":["default"]},
          {"id":"book-guests","component":"Text","props":{"as":"p"},"children":["Guests (1 guest)"],"states":["default"]},
          {"id":"book-nocharge","component":"Text","props":{"as":"p","tone":"secondary"},"children":["You won't be charged yet"],"states":["default"]},
          {"id":"book-breakdown","component":"StructuredList","props":{"headers":["Detail","Amount"],"rows":[{"id":"nights","cells":["440 x 5 nights","($2,200)"]},{"id":"discount","cells":["Long-stay discount","(-$400)"]},{"id":"cleaning","cells":["Cleaning fee","($100)"]},{"id":"service","cells":["Service fee","($0)"]},{"id":"total","cells":["Total before taxes","($1,900)"]}]},"states":["default"]},
          {"id":"book-report","component":"Link","props":{"href":"/listing-detail","variant":"inline"},"children":["Report this listing"],"states":["default"]},
          {"id":"book-reserve","component":"Link","props":{"href":"/booking-confirmation"},"children":["Reserve"],"states":["default"]}
        ]},
        {"id":"detail-inspiration","items":[
          {"id":"detail-insp-heading","component":"Text","props":{"as":"h2","variant":"title"},"children":["Inspiration for future gateways"],"states":["default"]},
          {"id":"detail-insp-showmore","component":"Link","props":{"href":"/"},"children":["Show more"],"states":["default"]},
          {"id":"detail-footer-support","component":"Text","props":{"as":"h3"},"children":["Support"],"states":["default"]},
          {"id":"detail-footer-hosting","component":"Text","props":{"as":"h3"},"children":["Hosting"],"states":["default"]},
          {"id":"detail-footer-airbnb","component":"Text","props":{"as":"h3"},"children":["Airbnb"],"states":["default"]},
          {"id":"detail-footer-legal","component":"Text","props":{"as":"p","tone":"secondary"},"children":["© 2026 Airbnb, Inc."],"states":["default"]}
        ]}
      ],
      "layout": {"root":{"display":"grid","gap":"calc(var(--spacing) * 8)"},"detail-header":{"display":"flex","flex-wrap":"wrap","gap":"calc(var(--spacing) * 3)","align-items":"center"},"guest-favourite":{"display":"grid","gap":"calc(var(--spacing) * 2)"},"booking-card":{"display":"grid","gap":"calc(var(--spacing) * 2)"}},
      "media": []
    },
    {
      "name": "BookingConfirmation",
      "path": "/booking-confirmation",
      "title": "Booking confirmed",
      "evidence": "my-website/figma/BookingConfirmation.png from Figma node 812-1056 (1440x2234), saved 2026-12-09; copy from my-docs/specs/plan.md (student, 2026-12-09)",
      "responsive": "Source is a single 1440px desktop frame; no other breakpoint is defined, so no media entries are declared.",
      "sections": [
        {"id":"summary","items":[
          {"id":"confirm-h1","component":"Text","props":{"as":"h1","variant":"title"},"children":["Booking confirmed"],"states":["default"]},
          {"id":"confirm-back","component":"Link","props":{"href":"/listing-detail"},"children":["←"],"states":["default"]},
          {"id":"confirm-card","component":"Tile","props":{"variant":"base"},"children":[
            {"id":"confirm-stay","component":"Text","props":{"as":"p"},"children":["Studio 42 Boutique, Paris"],"states":["default"]},
            {"id":"confirm-rating","component":"Text","props":{"as":"p","tone":"secondary"},"children":["★ 4.98 (567) · Guest favourite"],"states":["default"]},
            {"id":"confirm-cancel","component":"Text","props":{"as":"p"},"children":["Free cancellation (Cancel before 21 January for a full refund."],"states":["default"]},
            {"id":"confirm-policy","component":"Link","props":{"href":"/booking-confirmation","variant":"inline"},"children":["Full policy"],"states":["default"]},
            {"id":"confirm-dates","component":"Text","props":{"as":"p"},"children":["Dates (25–30 Dec 2026)"],"states":["default"]},
            {"id":"confirm-guests","component":"Text","props":{"as":"p"},"children":["Guests (1 adult)"],"states":["default"]},
            {"id":"confirm-prices","component":"StructuredList","props":{"headers":["Detail","Amount"],"rows":[{"id":"nights","cells":["5 nights x $453","$1,865"]},{"id":"total","cells":["Total GBP","$1,865"]}]},"states":["default"]},
            {"id":"confirm-breakdown","component":"Link","props":{"href":"/booking-confirmation","variant":"inline"},"children":["Price breakdown"],"states":["default"]},
            {"id":"confirm-code","component":"Text","props":{"as":"p","tone":"secondary"},"children":["Reservation code: H4M8XPLQ2V"],"states":["default"]}
          ],"states":["default"]}
        ]},
        {"id":"details-host","items":[
          {"id":"details-heading","component":"Text","props":{"as":"h2","variant":"title"},"children":["Details & Host information"],"states":["default"]},
          {"id":"details-list","component":"StructuredList","props":{"headers":["Detail","Value"],"rows":[{"id":"checkin","cells":["Check-in","Fri, 25 Dec 2026 · After 3:00 PM"]},{"id":"checkout","cells":["Check-out","Wed, 30 Dec 2026 · Before 11:00 AM"]},{"id":"address","cells":["Address","14 Rue des Francs-Bourgeois, Le Marais, Paris"]}]},"states":["default"]},
          {"id":"details-host-line","component":"Text","props":{"as":"p"},"children":["Hosted by Camille"],"states":["default"]},
          {"id":"details-entry","component":"Text","props":{"as":"p","tone":"secondary"},"children":["Self check-in with smart lock · Access code will be sent 24 hours before arrival"],"states":["default"]}
        ]},
        {"id":"confirm-inspiration","items":[
          {"id":"confirm-insp-heading","component":"Text","props":{"as":"h2","variant":"title"},"children":["Inspiration for future gateways"],"states":["default"]},
          {"id":"confirm-insp-showmore","component":"Link","props":{"href":"/"},"children":["Show more"],"states":["default"]},
          {"id":"confirm-footer-support","component":"Text","props":{"as":"h3"},"children":["Support"],"states":["default"]},
          {"id":"confirm-footer-hosting","component":"Text","props":{"as":"h3"},"children":["Hosting"],"states":["default"]},
          {"id":"confirm-footer-airbnb","component":"Text","props":{"as":"h3"},"children":["Airbnb"],"states":["default"]},
          {"id":"confirm-footer-legal","component":"Text","props":{"as":"p","tone":"secondary"},"children":["© 2026 Airbnb, Inc."],"states":["default"]}
        ]}
      ],
      "layout": {"root":{"display":"grid","gap":"calc(var(--spacing) * 8)"},"summary":{"display":"grid","gap":"calc(var(--spacing) * 3)"},"details-host":{"display":"grid","gap":"calc(var(--spacing) * 3)"}},
      "media": []
    }
  ]
}
```

## Facts, interpretations and decisions

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Screens, sections, copy, data | Three 1440px screens saved 2026-12-09 (389-2752, 812-393, 812-1056). All words from the student's paste of 2026-12-09, recorded verbatim in `my-docs/specs/plan.md`. Data is demo only (student, 2026-12-09). | Sections are ordered exactly as the student listed them; no section, price, date or name is added, corrected or recalculated, including the inconsistent totals ($440×5=$2,200 vs $1,900 total; $453×5=$1,865). | Approved by choosing "Approve revision 1" |
| Parts, props, eligibility | `pnpm ds:catalog` re-run 2026-12-09 for the eight used parts: Text, Link, Search, DatePicker, Select, Tag, Tile, StructuredList are all `Status: starter; API: supported; Page use: full public API` (Review scope: full public API and shipped states), and all four recorded hashes still match the catalog block above, so nothing changed since revision 2. ServiceTab and IconButton remain `approved_scope` and are not used. | Revision 3 uses **only unchanged starter parts**, so no item depends on a review scope. Every item declares `"states": ["default"]`: each part is used once in its base state with no state prop, and hover/focus/active come from the part's own CSS pseudo-classes, never from the page. Category chips ("category tabs" in the student's words) use **Tag**, not Tabs: a Tabs part needs panel content per tab, which the documents do not give, and Tag's own role is "category or filter label". Stay cards and the reservation card use Tile `clickable` with `href` so navigation is a real link. | Student asked in chat 2026-12-09 for revision 3 to add `"states": ["default"]` to every page-spec item |
| Routes, events, outcomes | Routes `/`, `/listing-detail`, `/booking-confirmation` (student, 2026-12-08). Search → `/listing-detail`; stay card and reservation card → their targets; Reserve → `/booking-confirmation`; back arrow → `/listing-detail`; `Show more` and footer → `/`. | Every navigation is a part with `href` (Link or clickable Tile); no Button navigates. Revision 3 declares **no bindings**: with the category row as static Tag chips there is no dynamic behavior left, so the pages are fully static demo content and generation creates no `PAGE_SLOT`. | Student chose "Link for both" (2026-12-09); demo data only |
| Layout, viewports, responsive | Frames are 1440 × 3416 / 3601 / 2234. No breakpoint is defined in any source. `pnpm ds:page` accepts only CSS property spelling in `layout`, and `--spacing` (4px) exists in `src/tokens/tokens.css`. | Layout uses token-based grid/flex gaps only; no colors, typography or part internals in `layout`. Revision 3 writes the two flex properties of Home `nav-hero` and Listing Detail `detail-header` as `flex-wrap` and `align-items` instead of `flexWrap`/`alignItems`; the declarations and their values are unchanged. `media` is empty because the source defines no breakpoint. | Student asked in chat 2026-12-09 for revision 3 and for `pnpm ds:page` to run; the spelling fix is reported here for that approval |
| Home main heading | The Figma Home frame (389-2752) shows `Start Your Trip with Airbnb` as the large hero heading, and `my-docs/specs/plan.md` (Pages row) gives the same words as Home's Title. Revisions 1–3 used them only as the browser-tab title, so Home rendered with no h1 while ListingDetail and BookingConfirmation each have one. | Revision 4 adds a first section `hero-title` with a single Text `as="h1"` `variant="title"` carrying exactly those words, in its own grid row above the nav/hero row, matching the Figma stacking. The words are the student's, not invented. | Student chose "Add the h1 in revision 4" (chosen in chat 2026-12-09) |

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | The heart save icon on the five stay cards: no heart glyph exists in `my-assets/icons` and none may be drawn or substituted. Options: omit it, or export `heart.svg` and review the Icon part first. | "Leave it out of revision 1" (chosen in chat 2026-12-09) | resolved — omission recorded |
| Q-02 | Home category row needs five ServiceTab tiles, but the review scope covers only `all` (unselected) and `homes` (selected); a second `pnpm ds:review ServiceTab` produced a byte-identical scope. Options: widen the review, use two tiles, or use unchanged starter parts. | Q: ServiceTab's reviewed scope covers only two of the five categories — how do you want to unblock generation? → A: first "I'll re-review ServiceTab for all five" (chosen in chat), which left the scope unchanged; then "swap to tags" (chosen in chat 2026-12-09). Revision 2 renders the row as five unchanged starter `Tag` chips: All, Homes, Hotels, Experiences, Services. | resolved — illustrations and the single-select tint are lost; recorded in the omissions |
| Q-03 | Hero fields: which parts for Where / Check in / Check out / Who. | "Search + DatePicker + Select" (chosen in chat 2026-12-09) | resolved |
| Q-04 | Search and Reserve navigate, but a Button may not. Which part? | "Link for both" (chosen in chat 2026-12-09) | resolved |
| Q-05 | Which Home category starts selected — not stated in the documents. | "All" (chosen in chat 2026-12-09) | resolved — recorded as a static row of Tag chips in revision 2, so all five chips keep the `default` state in revision 3 |
| Q-06 | Home rendered with no h1, although every page needs one and both the documents (Pages → Title) and the Figma hero give the words. Options: add it as an h1 in a new revision, or leave Home without one. | Q: Home has no h1, but your documents and the Figma screen both give "Start Your Trip with Airbnb" as its big heading. What should I do? → A: "Add the h1 in revision 4" (chosen in chat 2026-12-09). | resolved — added as section `hero-title` in revision 4 |

## Recorded omissions and deviations

- **Heart save icon** on the five stay cards: omitted (Q-01). No heart glyph exists; none invented.
- **5-photo gallery** on Listing Detail: omitted. No picture exists in `my-assets/images` for it, and pictures are never invented, generated, downloaded or substituted. Only the `Show all photos` link is kept, since those are the student's words.
- **Stay card dates, rating and price per night**: omitted. The documents give only each card's title and location; per-card dates, ratings and prices were not supplied, so they are not invented.
- **Destination grid images**: omitted for the same reason; only the 17 names are rendered as links.
- **Home legal bar**: the Home section list says "bottom legal/locale bar" with no words; the only legal line in the documents is `© 2026 Airbnb, Inc.` from Listing Detail, reused verbatim on all three pages.
- **Price inconsistencies** are reproduced exactly as given, never recalculated.
- **Footer columns** `Support`, `Hosting`, `Airbnb` render as headings only: no link labels were supplied for their contents.
- **Category chips** are Tag parts, not Tabs (see the interpretation table).
- **Home category row illustrations and selection tint** are lost in revision 2: the row uses five unchanged starter `Tag` chips instead of `ServiceTab`, because ServiceTab's reviewed scope covers only two of the five pictures and a second `pnpm ds:review ServiceTab` produced a byte-identical scope. Restoring the illustrated tiles needs a wider review record and a later revision.
- **Listing Detail and Booking Confirmation inspiration blocks** carry only the heading, `Show more` and the footer, because the student's copy for those pages says "category tabs, destination grid, Show more…" without repeating the 8 category names or 17 destinations; the full grid exists on Home.
- **Interactive part states** are not declared per item: every item lists only `default`, because the documents give no disabled, invalid, selected or error content for any field, and those states are never invented. Hover, focus and active stay inside the parts' own CSS.
- **Home h1** was missing through revision 3, because the words lived only in the browser-tab title. Revision 4 adds them on screen as section `hero-title`; the Figma hero photo behind the heading is still omitted like every other picture.

## After approval

Revision 4 changes a site that is already generated, and `pnpm ds:page` never overwrites existing files, so the change is reconciled by hand instead of regenerated: add the `hero-title` section markup to `my-website/pages/HomePage.tsx`, add its `display: grid` rule to `my-website/pages/HomePage.css`, and update the `// ds-page-plan:` hash on the first line of all three page files to the revision 4 plan hash (taken from the `ai:check-page` message). Revision 4 declares **no bindings**, so there is still no `PAGE_SLOT` data or event to fill — all three pages are static demo content. Then `pnpm ai:check-page Home`, `pnpm ai:check-page ListingDetail`, `pnpm ai:check-page BookingConfirmation`, `pnpm typecheck`, `pnpm ds:guard`, `pnpm web:build`, and finally `pnpm web:compare Home`. Existing files are never overwritten.
