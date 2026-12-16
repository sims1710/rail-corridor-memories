# Rail Corridor Memories

Mobile-friendly three-photo collage and interactive Rail Corridor walking guide. Photos are processed in the browser.

## Deploy

1. In MapTiler Cloud, create a dedicated **browser** key. Restrict its allowed HTTP origin to `sims1710.github.io` (or your actual GitHub Pages host) using MapTiler’s accepted format. Standard raster tiles are used, **not Static Maps API**.
2. In GitHub: Settings → Secrets and variables → Actions → Repository secrets, create `MAPTILER_API_KEY` with that browser key. Do not put the value in the repository or share it in screenshots.
3. In GitHub: Settings → Pages → Source, choose **GitHub Actions**.
4. Upload the website files **including the hidden `.github/workflows/deploy.yml` directory** to the repository root, then commit to `main`.
5. In Actions, confirm a successful `Deploy Rail Corridor Website` run. Open `guide.html` on the published site and test on a phone.

## How the map works

The workflow downloads Leaflet 1.9.4 during the build and bundles its CSS, JavaScript and icons inside the deployed site, so browsers do not need to load Leaflet from unpkg. Map tiles come from MapTiler's standard raster tile endpoint. The source `guide.html` keeps a placeholder, and the workflow injects the GitHub secret into **the deployment copy only**. The resulting browser key is still publicly visible in browser network requests: restrict its origins and monitor usage.

If the map reports an error, check the browser Network tab for `api.maptiler.com` response status, the MapTiler key's allowed origins and whether the Actions build succeeded. Never share a full URL containing the key.

## Notes

The landmark coordinates are approximate and the map is not turn-by-turn navigation. Verify route details with official NParks information. Photos are not sent to a server by the collage application.
