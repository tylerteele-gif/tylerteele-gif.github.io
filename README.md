# eFoil Florida site v2 (preview)

A static HTML/CSS preview of the redesigned eFoil Florida site: navy palette, Inter Tight + Inter, square corners. It is built so each section maps to a SiFly Central section type (see SIFLY-MAPPING.md). Every page is `noindex,nofollow`. **This is not the live site.**

## Pages
| File | What |
|---|---|
| index.html | Home |
| shop.html | SiFly lineup + compare table |
| product-stellar-x.html | Product page template (Stellar X) |
| lessons.html | Lesson pricing ($350 / $550 / $700) |
| tours.html | Rentals & tours (guided tour pricing $300 / $500 / $650) |
| about.html | About Tyler |
| contact.html | Call / text / email / address |
| faq.html | FAQ |
| **book.html** | **DESIGN MOCKUP of the booking restyle.** Nothing is submitted or stored, and dates and times are examples. The final step links to the real booking page (https://book.efoil-florida.com/book). All Book buttons on the other pages point here for the preview. |

Shared files: `styles.css` (one stylesheet, mobile-first) and `book.js` (the stepper on book.html: vanilla JS, no libraries, no network calls, no storage). Without JS, book.html shows all steps stacked and the final link still works.

## How it was built
- Hand-written HTML/CSS. Images are the existing SiFly media URLs (media.siflyfoils.com), so there are no local image files.
- Screenshots come from headless Chrome over CDP: `node shot.mjs file:///workspace/site-v2/PAGE.html 390 out.png 1` for mobile, and the same command with width 1440 and no `1` for desktop. Current shots are in `screenshots/`.
- Docs: AUDIT.md (consistency audit), SIFLY-MAPPING.md (section → SiFly type and settings), BOOKING-RESTYLE.md (what restyling the real booking app would take), BOOKING-FACTS.md (what the real booking platform does).

## Frozen backups: do not edit
- GitHub branches `saved-v2-porsche-lift-2026-12-04` and `saved-v2-navy-2026-12-04`
- `/workspace/site-snapshots/*`
- `/workspace/site-backup/2026-12-04-pre-restyle`
- `/workspace/site-backup/2026-12-04-booking-platform` (mirror + screenshots of book.efoil-florida.com)
