# Cognitive Computing Exam Desk

An offline-capable study site for five Cognitive Computing past papers. It includes the original paper scans, 65 worked answers, and step-through simulations.

## GitHub Pages

GitHub Pages publishes the root of `main`. To update the site, commit changes and push to `main`. The site uses relative file paths and requires no build step.

## Local progress

The site stores completed questions, bookmarks and the last selected paper in browser storage. Updates at the same Pages address keep that data. It belongs to the browser profile and device used to open the site.

Keep the storage keys in `app.js` and question IDs in `data.js` stable across releases. Existing IDs are used to associate saved progress with questions. If an ID must change, migrate the stored value before removing the old ID.

## Lecture library

The Lectures tab serves static WebP images of the supplied PowerPoint and PDF decks. The catalog records each deck's source filename and slide count. Slide images and extracted text load on demand, and the current lecture and slide are remembered separately from exam progress.

## Study backup

Each question supports a private remark. **Save data locally** takes a snapshot of remarks, stars and Done checks. On the hosted site it stores an encrypted browser cookie with a key held in IndexedDB on that browser. An oversized snapshot stays in IndexedDB with the cookie pointing to it. The standalone HTML uses local browser storage. If the usual progress entries are missing on load, the site restores them from the snapshot. Any existing progress entries take precedence.

## Appearance

The theme follows the device preference until changed with the header toggle. The selected theme is shared by the papers and lecture pages in the same browser. Menus and panels respect the browser's reduced-motion preference.

## Question-to-slide links

Worked questions link directly to the relevant slide in the lecture viewer. The hand-checked mapping is in `lecture-links.js` and uses the viewer's one-based slide numbers. Opening a link in a new tab keeps the original question open.
