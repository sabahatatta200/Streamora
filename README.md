# Streamora — Cinema-Style Streaming Demo — QA Fixed

A standalone streaming-platform UI demo built with **HTML5, CSS3, vanilla JavaScript, and local assets**. Streamora is a fictional demo brand and this project is not affiliated with any existing streaming service.

## Run

Extract the ZIP and open `index.html` in a modern browser. No npm, Node.js server, API key, database, or external image service is required.

## Demo sign-in

- Email: `demo@stream.local`
- Password: `demo123`

You can also create additional local demo accounts. Credentials and app state stay in browser `localStorage` only and are not transmitted.

## Main pages

- `index.html` — Sign in / local account creation
- `profiles.html` — Profile selection
- `browse.html` — Home / browse
- `tv-shows.html` — TV catalogue
- `movies.html` — Movie catalogue
- `new-popular.html` — New & Popular
- `my-list.html` — Saved titles for the active profile
- `search.html` — Search
- `account.html` — Account, profile controls, and settings

Every page is a real standalone HTML entry point using the shared `app.js` and `styles.css`; the secondary pages are not redirect placeholders.

## Working demo behavior

- Local authentication, validation, sign-up, sign-out and password show/hide
- Separate account data for locally created accounts
- Separate My List, ratings, Continue Watching, Watch Again and notifications for each profile
- Kids profile with a filtered kids-safe catalogue
- Like / Not for Me ratings that change recommendation ordering
- My List add/remove persistence
- Local video playback and Continue Watching progress
- Completed titles move to Watch Again
- Autoplay-next setting affects player completion behavior
- Browse-preview setting controls hover video previews
- English, Spanish and Urdu UI navigation labels
- Search and genre filtering
- Read/unread notifications
- Profile switching and profile-name editing
- Accessible detail modal with Escape close, focus trap and focus restoration
- Mobile bottom navigation

## Design / branding

- Fictional Streamora branding with a custom SVG logo and favicon
- Midnight navy, violet and cyan visual system
- Custom fictional titles and transformed local artwork to avoid visible third-party branding and title/art mismatches
- Distinct profile avatars
- Responsive card rails, hero, grids, modals and account layout

## Storage

The app uses:

`streamoraStateV3`

Use **Account → Reset demo data** to restore the original demo state.

## QA completed

- JavaScript syntax validation
- Required-file presence check
- Relative-link and local-asset reference check
- No external image/API dependencies
- No old third-party logo/favicon assets in the packaged build
- Desktop/tablet/mobile CSS breakpoints for 1440, 1024, 768, 480, 390 and 360 px use cases
- Keyboard/focus handling reviewed for cards and modal controls
- Unused duplicate artwork folder removed

## Browser support

Targeted for current Chrome, Edge, Firefox and Safari. The included preview video is local; exact codec playback support can vary by browser.


## Visual clarity repair
- Replaced blurred card artwork with crisp high-resolution Streamora artwork.
- Lightened browse surfaces and reduced heavy dark overlays.
- Removed thumbnail-to-video image swapping on hover.
- Hover now uses a subtle lift/scale while keeping the same thumbnail visible.
- The Browse setting now controls hover detail metadata instead of swapping media.


## Latest asset fix

- Replaced the stylized title thumbnails with **real photo-based card artwork** cropped from streaming-style media imagery.
- The content rows now display photo/video-art style cards instead of text-first thumbnails.


## Catalogue card identity fix

- Movie/show names are now permanently visible on every content card.
- Cards also show type, year and primary genre before hover.
- Home rails use a de-duplication pass so the same title is not repeatedly reused across the main rows.


## cinema-style visual pass

This build keeps the custom **Streamora** branding while adopting a much closer premium streaming layout: black/charcoal surfaces, a cinematic billboard hero, compact top navigation, horizontal content rails, Top 10 number cards, persistent movie/show names inside the artwork, cinema-style hover controls using the same image, and a responsive mobile navigation pattern.

All 32 catalogue cards in this revision use distinct locally stored photographic imagery rather than generated graphic thumbnails.


## Profile-aware catalogue

The browse experience now changes by profile:

- **Kids** — only 7+ family-safe titles; dedicated Kids Home, Kids Shows, Kids Movies, family movie night, funny/feel-good and magical-adventure rows.
- **Alex** — action, crime, spy, thriller and adventure weighted recommendations.
- **Maya** — drama, comedy, mystery, feel-good, family and international weighted recommendations.
- **Sam** — sci-fi, fantasy, adventure, mystery, teen and action weighted recommendations, capped at 16+.
- New adult accounts receive a general personalized mix, while their Kids profile keeps the family-safe restriction.

My List, Continue Watching, ratings and recommendations remain separate per profile.


## Final Kids revision

- Fixed Kids cards so the whole artwork is clickable and reliably opens title details.
- Added a visible Play control to Kids cards for direct playback.
- Prevented the hover-details layer from blocking card clicks.
- Added dedicated **Kids Movies** and **Kids TV Shows** rows on Kids Home.
- Kids Movies “Explore All” opens the Kids Movies page; Kids TV Shows opens the Kids Shows page.
- Kids catalogue contains 7 movie titles and 7 TV-show titles, all restricted to the Kids profile.

## Portfolio-style project structure

This edition keeps the original Streamora UI and JavaScript behavior while organizing the source into dedicated `css`, `js`, `images`, and `videos` directories for easier GitHub Pages deployment and portfolio maintenance.
