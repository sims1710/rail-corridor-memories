
# 🌿 Rail Corridor Memories

An interactive, mobile-friendly digital scrapbook and walking guide for Singapore's Rail Corridor.

Explore railway landmarks, discover interesting trivia, and create a personalised photo collage to remember your walk.

Built as a single-page website, with no user accounts or backend server required.

## ✨ Features

### 📸 Photo Collage Maker

- Add three photos from your device.
- Adjust photo zoom and positioning.
- Customise captions or retain the default labels:
  - 01 · Railway Landmark
  - 02 · Nature & Scenery
  - 03 · Favourite Moment
- Add an optional name (maximum 22 characters).
- Include an optional Rail Corridor Explorer badge.
- Download a high-resolution 1080 × 1350 PNG.
- Reset photos to start again.

### 🗺️ Interactive Walking Guide

- Interactive map powered by Leaflet and MapTiler.
- Four numbered landmarks between King Albert Park and Hillview.
- Select landmarks using map markers or stop buttons.
- Automatically zoom into the selected location.
- Read short descriptions and location-specific trivia.
- Use the Full Route button to view all stops.

Map locations are approximate and do not provide turn-by-turn navigation.

### 🌿 Park Etiquette

A dedicated button opens the official NParks dos and don'ts guidance in a new tab.

### 🔄 Single-Page Navigation

The website has two internal tabs:

- **Collage:** Create and download a personalised scrapbook.
- **Walking Guide:** Explore the interactive map and trivia.

The Park Etiquette button opens an external website.

Switching between tabs does not reload the page or reset uploaded photographs.

## 🛠️ Technology Stack

- HTML5
- CSS3
- Vanilla JavaScript
- HTML Canvas API
- Leaflet 1.9.4
- MapTiler
- GitHub Pages
- GitHub Actions

No React framework, database or application backend is required.

## 📁 Project Structure

```text
rail-corridor-memories/
├── index.html
├── styles.css
├── tabs.css
├── script.js
├── map.js
├── assets/
│   └── collage-template.png
├── .github/
│   └── workflows/
│       └── deploy.yml
└── README.md
```

**Note:** `guide.html` has been removed. Both the collage and walking guide are now contained in `index.html`.

Leaflet's CSS, JavaScript and image assets are downloaded during the GitHub Actions build and included in the deployed website under `vendor/leaflet/`.

## 🚀 Deployment

The website is hosted on GitHub Pages and deployed using GitHub Actions.

### 1. Create a MapTiler API Key

1. Visit https://cloud.maptiler.com/
2. Sign in or create a free account.
3. Open API Keys.
4. Create a dedicated browser API key.
5. Restrict its allowed HTTP origins to your GitHub Pages domain.

For this repository, use:

`sims1710.github.io`

Follow MapTiler's required origin format.

### 2. Configure GitHub Actions Secret

Open the GitHub repository and navigate to:

**Settings → Secrets and variables → Actions**

Select **New repository secret**.

Configure:

- **Name:** `MAPTILER_API_KEY`
- **Value:** Your MapTiler browser API key

Save the secret.

Do not insert the actual key into `index.html` or commit it to the repository.

### 3. Configure GitHub Pages

Navigate to:

**Settings → Pages → Build and deployment**

Set:

**Source:** GitHub Actions

The website will be deployed using `.github/workflows/deploy.yml`.

### 4. Deploy

1. Commit the website files to the `main` branch.
2. Open the GitHub **Actions** tab.
3. Wait for the deployment workflow to complete.
4. Open the published website:

https://sims1710.github.io/rail-corridor-memories/

Future pushes to `main` will trigger another deployment.

### 5. Deployment Workflow

The GitHub Actions workflow:

1. Checks out the repository.
2. Copies the website files into a deployment directory.
3. Downloads Leaflet 1.9.4 and includes its assets locally.
4. Retrieves `MAPTILER_API_KEY` from GitHub Actions Secrets.
5. Replaces the MapTiler placeholder in the deployed copy of `index.html`.
6. Uploads the website artifact.
7. Deploys it to GitHub Pages.

The repository source retains the placeholder:

```javascript
const MAPTILER_API_KEY='PASTE_YOUR_MAPTILER_API_KEY_HERE';
```

Only the deployment copy receives the configured key.

## 🔐 Privacy & Security

### Participant Photos

- Photos are processed locally in the user's browser.
- Photos are not intentionally uploaded to a server.
- No account or login is required.
- No database stores participant images.
- The generated collage is downloaded directly to the user's device.

### MapTiler API Key

The MapTiler key is stored in GitHub Actions Secrets and injected during deployment.

Because the map runs in the browser, the deployed key remains visible to website visitors.

GitHub Secrets prevents committing the key to source control, but does not make a browser key private.

Recommended precautions:

- Use a dedicated browser key.
- Restrict allowed HTTP origins.
- Monitor API usage.
- Revoke unused keys.
- Never use private server credentials in frontend code.

### External Resources

The website loads map tiles from MapTiler and may load fonts from Google Fonts.

The Park Etiquette button links to the official NParks website.

## 📱 How to Use

### Create a Collage

1. Open the website.
2. Select the Collage tab.
3. Add three photographs.
4. Adjust photo positioning and zoom.
5. Edit captions if desired.
6. Enter an optional name.
7. Enable or disable the Explorer badge.
8. Select Download My Collage.

The completed collage will be saved as a PNG.

### Explore the Walking Guide

1. Select the Walking Guide tab.
2. Explore the interactive map.
3. Tap a numbered marker or landmark button.
4. Read the selected location's description and trivia.
5. Use Full Route to return to the complete map view.

Select Collage at any time to return to the photo editor.

## 🧪 Testing Checklist

### Collage

- [ ] Three photos can be selected.
- [ ] Unsupported files are rejected.
- [ ] Photo positioning and zoom work.
- [ ] Default captions display correctly.
- [ ] Captions can be edited.
- [ ] Optional name respects the 22-character limit.
- [ ] Explorer badge appears when enabled.
- [ ] Reset Photos works.
- [ ] PNG exports at 1080 × 1350 resolution.
- [ ] Editing controls are excluded from the PNG.

### Navigation

- [ ] Collage tab opens by default.
- [ ] Walking Guide opens without reloading.
- [ ] Uploaded photos remain when switching tabs.
- [ ] Park Etiquette opens in a new tab.
- [ ] Active tab is visually highlighted.

### Interactive Map

- [ ] MapTiler tiles load successfully.
- [ ] Map can be dragged and zoomed.
- [ ] All four numbered markers appear.
- [ ] Selecting a marker updates the trivia.
- [ ] Selecting a landmark zooms to its location.
- [ ] Full Route resets the map view.
- [ ] Map renders correctly after switching tabs.

### Device Compatibility

- [ ] iPhone Safari
- [ ] Android Chrome
- [ ] Desktop Chrome
- [ ] Microsoft Edge

## 📌 Important Notes

- The website is publicly accessible through GitHub Pages.
- The walking guide is informational only.
- Landmark coordinates should be verified before the walk.
- The website does not provide live navigation or GPS tracking.
- Internet access is required to load the interactive map.
- Park rules and event permissions should be verified through official NParks guidance.
- Avoid including confidential or personal information in the public repository.

## 📄 License

No licence has been specified.

The website may contain design assets created using Canva. Their reuse and redistribution remain subject to the applicable Canva licence terms.

---

Made for a little journey through nature. 🌿🚂
