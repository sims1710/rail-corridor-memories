# Rail Corridor Memories

Static, mobile-friendly, private three-photo scrapbook collage maker based on the supplied Canva mockups.

## Use
1. Open the site on a phone or desktop.
2. Add three photos, adjust their zoom/position, optionally type your name.
3. Click **Download my collage** to save a 1080 × 1350 PNG.

Photos are read locally in the browser and are not uploaded to any server. No cookies, analytics or external JavaScript dependencies.

## Publish on GitHub Pages
1. Create a **public** GitHub repository (for example `rail-corridor-memories`).
2. Upload `index.html`, `styles.css`, `script.js` and the `assets` directory, preserving the folder structure. Do not upload the `reference` mockups; they're only supplied for comparison.
3. In repository **Settings → Pages**, choose **Deploy from a branch**, branch **main**, folder **/(root)**, and Save.
4. Open `https://YOUR-USERNAME.github.io/rail-corridor-memories/` once GitHub has deployed it.
5. Test with three photos on a phone before sharing the URL or QR code.

The website is public, even though photo processing is local. Confirm external-site use is acceptable for your workplace event. The PNG contains the route and event date but no corporate name.

## Local testing
Run `python3 -m http.server 8000` in this directory and open `http://localhost:8000`.

## Limitations
Some phone browsers may save the image to Downloads rather than the photo gallery. Use the phone's Files/Downloads app to locate it. Image adjustments use zoom and directional buttons for predictable mobile controls.

## Updated Canva design
The 16 December updated Canva `Collage Empty.png` is used as the background. Route text is part of the artwork; optional name is written on the footer underline. The Explorer badge is positioned below the name, away from the train and tracks.

## Interactive landmark map
The `guide.html` page now displays an OpenStreetMap/Leaflet map with four approximate landmark markers and stop-specific trivia. It no longer contains walking reminders. The map uses external tile and script requests (OpenStreetMap and unpkg), unlike the local-only collage; visitors need internet access and those providers receive normal web requests. Map markers are approximate and should be confirmed against the actual route before sharing.


## MapTiler setup (required before map works)

1. Sign up at https://cloud.maptiler.com/ and create a **browser API key** under API keys. Do not use a MapTiler service token.
2. Open `guide.html` in a text editor. Replace `PASTE_YOUR_MAPTILER_API_KEY_HERE` with your browser API key (keep the surrounding single quotes).
3. In MapTiler's key settings, set **Allowed HTTP origins** to `sims1710.github.io` (the host, not the repository path), then save.
4. Upload the modified `guide.html` along with the other site files to your existing GitHub repository and commit to `main`.
5. Wait for GitHub Pages to redeploy, then open `guide.html` on your published site and check that the tiles, markers and trivia load.

A browser key is visible to site visitors by design. Restrict it to your website origin and monitor usage. Do not paste private account passwords or MapTiler service tokens into the HTML. If testing locally, add localhost as a temporary allowed origin using a separate development key; remove it before production.

The map markers are approximate and not a verified walking route.
