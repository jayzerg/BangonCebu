# GitHub Pages Deployment Guide

This guide explains how to deploy the Help Map Navigation app to GitHub Pages.

## About This Version

This GitHub Pages version of the app:
- Works completely client-side (no backend required)
- Stores all data locally in the user's browser
- Uses Leaflet.js with OpenStreetMap (no API keys needed)
- Includes export/import functionality for sharing pins

## Deployment Steps

1. **Commit your changes**
   ```bash
   git add .
   git commit -m "Prepare for GitHub Pages deployment"
   ```

2. **Push to your repository**
   ```bash
   git push origin main
   ```

3. **Enable GitHub Pages**
   - Go to your repository on GitHub
   - Click on "Settings" tab
   - Scroll down to the "Pages" section
   - Under "Source", select:
     - Branch: main
     - Folder: / (root)
   - Click "Save"

4. **Wait for deployment**
   - GitHub will automatically deploy your site
   - It may take a few minutes for the first deployment
   - Your site will be available at: `https://yourusername.github.io/your-repository-name`

## How Pin Sharing Works on GitHub Pages

Since GitHub Pages only serves static files, real-time pin sharing isn't possible. However, we've implemented a workaround:

1. **Export Pins**: Users can export their pins as a JSON file
2. **Share File**: Users can share this file through email, messaging, etc.
3. **Import Pins**: Other users can import the JSON file to see those pins

## Limitations

Compared to the full backend version:
- No real-time pin sharing
- No persistent storage across devices
- No user authentication
- Data stored only in the browser

## Upgrading to Full Version

To get real-time pin sharing, you would need:
1. A backend server (Node.js, Python, etc.)
2. A database (MongoDB, PostgreSQL, etc.)
3. Hosting for the backend (Heroku, AWS, etc.)

Contact the developer for assistance with setting up the full version.