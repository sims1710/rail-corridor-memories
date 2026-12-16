# Rail Corridor Memories

Mobile-friendly photo collage maker and landmark trivia guide for the King Albert Park–Hillview Rail Corridor walk.

## Features
- Three editable photo slots, captions, optional name and Explorer badge
- Download a personalised PNG; photos are processed locally in the browser
- Landmark map with numbered interactive markers, zoom buttons and location-based trivia
- No account or photo-upload backend

## Deploy to GitHub Pages
1. Upload all files **including `.github/workflows/deploy.yml`** to the repository root.
2. Create a dedicated **MapTiler browser API key** in MapTiler Cloud.
3. Restrict its allowed origin to `https://YOUR-USERNAME.github.io` according to MapTiler's origin syntax.
4. In GitHub, go to **Settings → Secrets and variables → Actions** and create a repository secret named `MAPTILER_API_KEY`.
5. Under **Settings → Pages**, set **Source: GitHub Actions**.
6. Push to `main`; watch the deployment in **Actions**. A green deployment indicates publication, not necessarily that the MapTiler key works.
7. Open `guide.html` on your phone and verify the map loads, numbered markers work and trivia opens.

## Map implementation
The guide uses MapTiler's static map image endpoint, avoiding the external Leaflet scripts that were blocked in the previous version. It supports selectable markers, basic zoom controls and resetting the map, but **does not support drag-to-pan**. A live MapTiler account/key is needed to test tile authorization.

The `guide.html` file deliberately contains `PASTE_YOUR_MAPTILER_API_KEY_HERE`. The GitHub Actions workflow replaces it in the **deployed copy only**. Do not commit the real key. The browser key remains visible to site visitors; GitHub Secrets protects source control, not the deployed browser key. Restrict origins and monitor usage.

## Notes
- Coordinates are approximate and do not represent turn-by-turn navigation.
- The website requires an internet connection for the map.
- No SMRT logo or company information is included.
- Validate the route and any required event permissions separately.
