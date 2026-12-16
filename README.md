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
