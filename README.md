# Cognitive Computing Exam Desk

An offline-capable study site for four Cognitive Computing past papers. It includes the original paper scans, 49 worked answers, and step-through simulations.

## GitHub Pages

GitHub Pages publishes the root of `main`. To update the site, commit changes and push to `main`. The site uses relative file paths and requires no build step.

## Local progress

The site stores completed questions, bookmarks and the last selected paper in browser storage. Updates at the same Pages address keep that data. It belongs to the browser profile and device used to open the site.

Keep the storage keys in `app.js` and question IDs in `data.js` stable across releases. Existing IDs are used to associate saved progress with questions. If an ID must change, migrate the stored value before removing the old ID.

## Lecture library

The Lectures tab serves static WebP images of the supplied PowerPoint and PDF decks. The catalog records each deck's source filename and slide count. Slide images and extracted text load on demand, and the current lecture and slide are remembered separately from exam progress.
