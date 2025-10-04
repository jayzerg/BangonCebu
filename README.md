# Help Map Navigation App

A web application that allows users to pin their location when they need help. This app uses Leaflet.js with OpenStreetMap for mapping functionality and is optimized for GitHub Pages deployment.

## GitHub Pages Version Features

- Get current location with one click
- Pin your location when you need help
- Add a descriptive message to your help request
- Export your pins as a JSON file to share with others
- Import pins from other users (JSON files)
- Responsive design that works on mobile and desktop
- No API key required (uses free OpenStreetMap)

## Important Limitation: GitHub Pages Version

⚠️ **This GitHub Pages version stores pins locally in your browser only.** This is because:
1. GitHub Pages only serves static files and cannot run backend servers
2. There's no database to store and share pin data between users

### How to Share Pins on GitHub Pages

1. Click "Export My Pins" to download your pins as a JSON file
2. Share this file with others through email, messaging, etc.
3. Others can click "Import Pins" to load your help requests

## Full Version (With Backend)

For a full version with real-time sharing between users, a backend server is required. This would include:
- Backend server (Node.js, Python, etc.)
- Database to store pin data (MongoDB, PostgreSQL, etc.)
- User authentication system
- Real-time communication

With these additions, the app could:
- Show real-time pins from other users who need help
- Allow responders to see help requests automatically
- Enable communication between users

## Deployment to GitHub Pages

This app is already optimized for GitHub Pages deployment:

1. **Push to Your Repository**
   ```bash
   git add .
   git commit -m "Update app for GitHub Pages"
   git push origin main
   ```

2. **Enable GitHub Pages**
   - Go to your repository settings
   - Scroll down to the "Pages" section
   - Under "Source", select "Deploy from a branch"
   - Select "main" branch and "/ (root)" folder
   - Click "Save"

3. **Access Your App**
   - After a few minutes, your app will be available at `https://yourusername.github.io/your-repository-name`

## How to Use (GitHub Pages Version)

1. Open your deployed app in a web browser
2. Click "Get My Location" to find your current position
3. Click "Pin My Location" to mark your position on the map
4. Optionally, add a message describing your situation in the text box
5. Click "Request Help" to finalize your help request
6. Click "Export My Pins" to download your pins as a JSON file
7. Share this file with others who can import it
8. Use "Clear All Pins" to remove all markers from the map

## Files

- `index.html`: Main HTML structure
- `style.css`: Styling for the app
- `script.js`: JavaScript functionality for maps and location services
- `README.md`: This file

## Browser Support

This app works in all modern browsers that support:
- Geolocation API
- Modern JavaScript (ES6+)
- File API (for export/import functionality)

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
- All data is stored locally in the browser (localStorage)
- No personal information is collected or transmitted
- For sharing pins with others, use the export/import functionality