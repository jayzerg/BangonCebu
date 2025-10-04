# Help Map Navigation App

A web application that allows users to pin their location when they need help. This app uses Leaflet.js with OpenStreetMap for mapping functionality, making it perfect for GitHub Pages deployment.

## Features

- Get current location with one click
- Pin your location when you need help
- Add a descriptive message to your help request
- Clear all pins when no longer needed
- Responsive design that works on mobile and desktop
- No API key required (uses free OpenStreetMap)

## Deployment to GitHub Pages

1. **Create a GitHub Repository**
   - Go to GitHub and create a new repository
   - Name it something like `help-map-navigation`

2. **Upload Files**
   - Upload all files from this folder to your repository
   - Make sure `index.html` is in the root directory

3. **Enable GitHub Pages**
   - Go to your repository settings
   - Scroll down to the "Pages" section
   - Under "Source", select "Deploy from a branch"
   - Select "main" branch and "/ (root)" folder
   - Click "Save"

4. **Access Your App**
   - After a few minutes, your app will be available at `https://yourusername.github.io/help-map-navigation`

## How to Use

1. Open the deployed app in a web browser
2. Click "Get My Location" to find your current position
3. Click "Pin My Location" to mark your position on the map
4. Optionally, add a message describing your situation in the text box
5. Click "Request Help" to finalize your help request
6. Use "Clear All Pins" to remove all markers from the map

## Files

- `index.html`: Main HTML structure
- `style.css`: Styling for the app
- `script.js`: JavaScript functionality for maps and location services
- `README.md`: This file

## Browser Support

This app works in all modern browsers that support:
- Geolocation API
- Modern JavaScript (ES6+)

## Customization

You can customize:
- Colors by modifying the CSS variables in `style.css`
- Map styles by changing the tile layer in `script.js`
- Marker icons and styles
- Button texts and labels

## Libraries Used

- [Leaflet.js](https://leafletjs.com/) - Open-source JavaScript library for mobile-friendly interactive maps
- [OpenStreetMap](https://www.openstreetmap.org/) - Free, editable map of the whole world

## Notes

- This app works completely client-side and doesn't require a backend
- All data is stored locally in the browser
- No personal information is collected or transmitted