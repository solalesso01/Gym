# Security and privacy

Everyday is a self-contained static web app.

- It has no third-party JavaScript, downloaded packages, advertising, analytics, accounts, or payment code.
- Workout, water, meal, and check-in data stays in the browser's local storage on the user's device.
- Meal photos are resized, stripped of their original metadata, and stored only as small local previews.
- It does not send personal data to a server.
- A restrictive Content Security Policy allows the browser to load only the app's own files.
- Offline support caches only the six files that make up the app.

The source files are readable and auditable: `index.html`, `styles.css`, `app.js`, `manifest.webmanifest`, `sw.js`, and `icon.svg`.
