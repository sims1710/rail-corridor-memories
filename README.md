
# 🌿 Rail Corridor Memories

An interactive, mobile-friendly photo collage maker and walking guide for a Rail Corridor adventure in Singapore.

Participants can create a personalised scrapbook, explore landmarks along the route, answer location-based trivia, and download their completed collage as a PNG.

The website is hosted on GitHub Pages and requires no user accounts or backend server.

## ✨ Features

### Photo Collage Maker
- Upload three photographs from your device.
- Adjust photo positioning and zoom.
- Customise photo captions or retain the default labels.
- Add an optional name (maximum 22 characters).
- Include an optional Rail Corridor Explorer badge.
- Download the completed collage as a 1080 × 1350 PNG.
- Reset photos to start again.

### Interactive Walking Guide
- Interactive map powered by Leaflet and MapTiler.
- Four numbered landmarks along the Rail Corridor.
- Tap map markers to explore each location.
- Location-specific trivia with revealable answers.
- Navigation between the map and collage maker.

### Privacy
- Photos are processed locally in the browser.
- No photo uploads to a server.
- No user registration or login.
- No database or server-side photo storage.

## 🛠️ Technology Stack

- HTML5
- CSS3
- JavaScript
- Canvas API for image processing and PNG export
- Leaflet for interactive maps
- MapTiler for map tiles
- GitHub Pages for hosting
- GitHub Actions for deployment

## 📁 Project Structure

```text
rail-corridor-memories/
├── index.html
├── guide.html
├── styles.css
├── script.js
├── assets/
│   └── collage-template.png
├── .github/
│   └── workflows/
│       └── deploy.yml
└── README.md
```

The deployment workflow must be created separately if it is not already present.

## 🚀 Deployment

The website is deployed using GitHub Actions and GitHub Pages.

### 1. Create a MapTiler API Key

1. Visit https://cloud.maptiler.com/
2. Create a free MapTiler account.
3. Navigate to API Keys.
4. Create a dedicated browser API key for this website.
5. Restrict the key to your GitHub Pages origin:

   `https://YOUR-USERNAME.github.io`

6. Save your changes.

Use the origin format accepted by MapTiler. Do not include the repository path unless MapTiler explicitly requires it.

### 2. Add the GitHub Repository Secret

1. Open your GitHub repository.
2. Navigate to:

   Settings → Secrets and variables → Actions

3. Select New repository secret.
4. Enter:

   Name: `MAPTILER_API_KEY`

   Secret: Your MapTiler browser API key

5. Click Add secret.

Do not commit the API key directly into the repository.

### 3. Configure GitHub Pages

1. Navigate to:

   Settings → Pages

2. Under Build and deployment, select:

   Source: GitHub Actions

3. Save the configuration.

The website will now be published through the deployment workflow rather than directly from the main branch.

### 4. Configure the Deployment Workflow

Create the following file:

`.github/workflows/deploy.yml`

The workflow should:

1. Trigger when changes are pushed to the `main` branch.
2. Check out the repository.
3. Copy the website files into a deployment directory.
4. Read `MAPTILER_API_KEY` from GitHub Actions Secrets.
5. Replace the MapTiler placeholder in the deployment copy of `guide.html`.
6. Upload the generated website as a GitHub Pages artifact.
7. Deploy the artifact to GitHub Pages.

The workflow requires these permissions:

- `contents: read`
- `pages: write`
- `id-token: write`

The workflow should fail if the API key is missing or the placeholder cannot be found.

### 5. Keep the API Key Placeholder

In `guide.html`, retain:

```javascript
const MAPTILER_API_KEY = 'PASTE_YOUR_MAPTILER_API_KEY_HERE';
```

Do not manually replace this placeholder with your actual API key.

GitHub Actions will inject the key into the deployment copy during publishing.

### 6. Deploy the Website

1. Commit all website files to the `main` branch.
2. Open the Actions tab in GitHub.
3. Select the deployment workflow.
4. Wait for the workflow to complete successfully.
5. Visit the GitHub Pages URL:

   `https://YOUR-USERNAME.github.io/rail-corridor-memories/`

Future pushes to `main` will trigger a new deployment automatically.

## 🔐 Security

### MapTiler API Key

The MapTiler browser API key is stored as a GitHub Actions repository secret.

During deployment, the key is inserted into the generated website.

**Important:** Since the map runs in the browser, the deployed API key remains visible through browser developer tools and network requests.

GitHub Actions Secrets prevent the key from being stored directly in the repository, but do not make it private from website visitors.

For additional protection:

- Use a dedicated browser API key.
- Restrict allowed HTTP origins in MapTiler.
- Apply available usage restrictions.
- Monitor API usage.
- Revoke the key when it is no longer required.

Never expose private server credentials, account passwords, or authentication tokens in client-side code.

### Participant Photos

Photographs are processed locally using JavaScript and the Canvas API.

The application does not intentionally transmit participant photographs to GitHub, MapTiler, or another server.

Only the webpage and map resources are downloaded from external services.

## 📱 User Guide

### Create a Photo Collage

1. Open the website on your phone or computer.
2. Select Add Photo for each of the three photo slots.
3. Choose photographs from your device.
4. Adjust the photo zoom and positioning.
5. Edit the captions if desired.
6. Enter your name (optional).
7. Enable the Explorer badge if desired.
8. Select Download My Collage.
9. Save the generated PNG to your device.

### Explore the Walking Guide

1. Open the Walking Guide page.
2. Explore the interactive map.
3. Tap a numbered landmark marker.
4. Read the landmark description.
5. Reveal the associated trivia answer.
6. Return to the collage maker when ready.

The map requires an internet connection.

## 🧪 Testing Checklist

Before sharing the website, verify the following.

### Photo Collage
- [ ] Three photographs can be selected.
- [ ] Only supported image files are accepted.
- [ ] Photo positioning and zoom work correctly.
- [ ] Default captions are displayed correctly.
- [ ] Captions can be edited or cleared.
- [ ] Name input respects the 22-character limit.
- [ ] Explorer badge appears when enabled.
- [ ] Reset Photos works.
- [ ] PNG downloads at 1080 × 1350 resolution.
- [ ] Exported PNG excludes editing controls.

### Interactive Map
- [ ] MapTiler tiles load successfully.
- [ ] No 403 authentication or access errors occur.
- [ ] All four landmark markers appear.
- [ ] Markers display the correct location details.
- [ ] Trivia questions and answers work.
- [ ] Map controls work on mobile.
- [ ] Navigation between pages works.

### Compatibility
- [ ] iPhone Safari
- [ ] Android Chrome
- [ ] Desktop Chrome
- [ ] Microsoft Edge

## 📝 Notes

- The website is intended for casual recreational use.
- Landmark positions should be verified against the actual walking route.
- The map is informational and does not provide turn-by-turn navigation.
- GitHub Pages hosting is publicly accessible.
- Avoid including confidential information or personal details in public repository files.
- Any organisational approval or event permits must be handled separately.

## 📄 License

No licence has been specified.

All rights remain with the respective copyright holders of the code, illustrations, and design assets.

Do not assume third-party Canva assets are licensed for unrestricted redistribution.

---

Made for a little journey through nature. 🌿🚂
