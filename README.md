
# 🌿 Rail Corridor Memories

A mobile-friendly digital scrapbook and interactive walking guide for Singapore's Rail Corridor.

Explore landmarks, discover railway trivia, and create a personalised photo collage to remember your walk.

## ✨ Features

### 📸 Photo Collage
- Add three photos and adjust their positioning and zoom.
- Customise captions and add an optional name (max. 22 characters).
- Include an optional Rail Corridor Explorer badge.
- Download a personalised 1080 × 1350 PNG.
- Reset photos and start again.

### 🗺️ Walking Guide
- Interactive Leaflet map powered by MapTiler.
- Four landmarks between King Albert Park and Hillview.
- Numbered markers with compact information popups.
- Stop Stories with historical photographs and trivia.
- Zoom to individual landmarks or view the full route.
- Direct link to NParks' park etiquette guidance.

### 🔐 Privacy & Security
- Photos are processed locally in the browser.
- No accounts, database, or server-side photo storage.
- Name and caption validation with character limits.
- Supported image formats and file-size/resolution limits.
- Content Security Policy (CSP) restricts external resources.
- MapTiler key managed through GitHub Actions Secrets.

**Note:** The MapTiler browser key remains visible in deployed client-side code. Its allowed origins should be restricted in MapTiler.

## 🛠️ Tech Stack

HTML · CSS · JavaScript · Canvas API · Leaflet · MapTiler · GitHub Pages · GitHub Actions

## 📁 Project Structure

```text
rail-corridor-memories/
├── index.html
├── styles.css
├── tabs.css
├── script.js
├── map.js
├── config.js
├── navigation.js
├── assets/
│   └── collage-template.png
├── .github/
│   └── workflows/
│       └── deploy.yml
└── README.md
```

Leaflet assets are downloaded during deployment and served locally.

## 🚀 Deployment

### 1. Configure MapTiler

1. Create a browser API key at https://cloud.maptiler.com/
2. Restrict allowed HTTP origins to your GitHub Pages domain.
3. Keep the placeholder in `config.js` unchanged.

### 2. Add GitHub Secret

Navigate to:

**Settings → Secrets and variables → Actions**

Create a repository secret:

`MAPTILER_API_KEY`

Set its value to your MapTiler browser key.

### 3. Enable GitHub Pages

Navigate to:

**Settings → Pages → Build and deployment**

Select **GitHub Actions** as the deployment source.

### 4. Publish

Commit changes to the `main` branch.

The deployment workflow automatically:
- Prepares the website files.
- Downloads Leaflet locally.
- Injects the MapTiler key into the deployed configuration.
- Publishes the website to GitHub Pages.

**Live website:**

https://sims1710.github.io/rail-corridor-memories/

## 🧪 Testing

Before sharing, verify:

- [ ] Photo uploads, positioning and PNG download work.
- [ ] Invalid or oversized images are rejected.
- [ ] Name and caption limits work.
- [ ] Switching tabs preserves uploaded photos.
- [ ] Map markers, popups and Stop Stories work.
- [ ] No JavaScript or CSP errors appear.
- [ ] Website works on iPhone and Android.

## 📌 Notes

- The website is publicly accessible.
- Map coordinates are approximate, not turn-by-turn navigation.
- Map tiles and external photographs require internet access.
- MapTiler and other external providers may receive normal request metadata.
- GitHub Pages deployment does not guarantee application security.
- Use only photographs and design assets with appropriate permissio
- The source code is licensed under MIT. Third-party images, fonts, illustrations and design assets remain subject to their respective licenses and are not covered by th MIT License.
---

Made for a little journey through nature. 🌿🚂
