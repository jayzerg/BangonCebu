// Global variables
let map;
let currentPositionMarker = null;
let helpMarkers = [];
let sharedMarkers = [];
let userPosition = null;

// Initialize the map
function initMap() {
    // Default center (will be updated when we get user's location)
    const defaultCenter = { lat: 40.7128, lng: -74.0060 }; // New York City
    
    // Create map
    map = L.map('map').setView([defaultCenter.lat, defaultCenter.lng], 13);
    
    // Add OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
    }).addTo(map);
    
    // Update UI status
    updateStatusBar();
    
    console.log("Map initialized");
}

// Get user's current location
function getUserLocation() {
    const getLocationBtn = document.getElementById('getLocationBtn');
    getLocationBtn.innerHTML = 'Locating...';
    getLocationBtn.disabled = true;
    
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            position => {
                userPosition = {
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                };
                
                // Update map center to user's location
                map.setView([userPosition.lat, userPosition.lng], 15);
                
                // Add or update marker for current position
                if (currentPositionMarker) {
                    currentPositionMarker.setLatLng([userPosition.lat, userPosition.lng]);
                } else {
                    currentPositionMarker = L.marker([userPosition.lat, userPosition.lng]).addTo(map)
                        .bindPopup('Your Location')
                        .openPopup();
                }
                
                // Enable pin button
                document.getElementById('pinLocationBtn').disabled = false;
                
                // Reset button
                getLocationBtn.innerHTML = 'Get My Location';
                getLocationBtn.disabled = false;
                
                console.log("User location:", userPosition);
            },
            error => {
                console.error("Error getting location:", error);
                alert('Error getting your location. Please make sure location services are enabled.');
                
                // Reset button
                getLocationBtn.innerHTML = 'Get My Location';
                getLocationBtn.disabled = false;
            }
        );
    } else {
        alert('Geolocation is not supported by your browser.');
        getLocationBtn.innerHTML = 'Get My Location';
        getLocationBtn.disabled = false;
    }
}

// Pin the current location
function pinCurrentLocation() {
    if (!userPosition) {
        alert('Please get your location first.');
        return;
    }
    
    // Create a help marker at the user's current position
    const helpMarker = L.marker([userPosition.lat, userPosition.lng]).addTo(map)
        .bindPopup('<div><strong>Help Request</strong><br>Your location has been pinned.<br>Click "Request Help" to send details.</div>');
    
    // Store marker reference
    helpMarkers.push(helpMarker);
    
    // Update status bar
    updateStatusBar();
    
    // Show confirmation
    alert('Your location has been pinned! Click "Request Help" to send details about your situation.');
    
    console.log("Location pinned:", userPosition);
}

// Clear all help pins
function clearAllPins() {
    if (helpMarkers.length === 0) {
        alert('No pins to clear.');
        return;
    }
    
    // Remove all markers from the map
    helpMarkers.forEach(marker => {
        map.removeLayer(marker);
    });
    
    // Clear the array
    helpMarkers = [];
    
    // Update status bar
    updateStatusBar();
    
    alert('All pins cleared.');
    console.log("All pins cleared");
}

// Request help with message
function requestHelp() {
    if (helpMarkers.length === 0) {
        alert('Please pin your location first.');
        return;
    }
    
    const message = document.getElementById('helpMessage').value || 'No message provided';
    const lastMarker = helpMarkers[helpMarkers.length - 1];
    
    // Update the popup with the help message
    lastMarker.bindPopup(`
        <div>
            <strong>HELP REQUEST</strong><br>
            <strong>Location:</strong> ${lastMarker.getLatLng().lat.toFixed(6)}, ${lastMarker.getLatLng().lng.toFixed(6)}<br>
            <strong>Message:</strong> ${message}<br>
            <em>Status: Help requested!</em>
        </div>
    `);
    
    // Open the popup
    lastMarker.openPopup();
    
    // Show confirmation
    alert('Help requested! Your location and message have been recorded.');
    
    console.log("Help requested with message:", message);
}

// Export pins as JSON
function exportPins() {
    if (helpMarkers.length === 0) {
        alert('No pins to export.');
        return;
    }
    
    const pins = helpMarkers.map(marker => ({
        latitude: marker.getLatLng().lat,
        longitude: marker.getLatLng().lng,
        message: document.getElementById('helpMessage').value || 'No message provided',
        timestamp: new Date().toISOString()
    }));
    
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(pins, null, 2));
    const downloadAnchorNode = document.createElement('a');
    downloadAnchorNode.setAttribute("href", dataStr);
    downloadAnchorNode.setAttribute("download", "help-pins.json");
    document.body.appendChild(downloadAnchorNode);
    downloadAnchorNode.click();
    downloadAnchorNode.remove();
    
    alert('Pins exported! You can share this file with others.');
}

// Import pins from JSON
function importPins() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'application/json';
    
    input.onchange = e => {
        const file = e.target.files[0];
        const reader = new FileReader();
        reader.readAsText(file, 'UTF-8');
        
        reader.onload = readerEvent => {
            try {
                const content = readerEvent.target.result;
                const pins = JSON.parse(content);
                
                // Clear existing shared markers
                sharedMarkers.forEach(marker => map.removeLayer(marker));
                sharedMarkers = [];
                
                // Add imported pins to the map
                pins.forEach(pin => {
                    const sharedMarker = L.marker([pin.latitude, pin.longitude]).addTo(map)
                        .bindPopup(`<div><strong>Shared Help Request</strong><br>${pin.message || 'No message'}<br><em>Posted: ${new Date(pin.timestamp).toLocaleString()}</em></div>`);
                    sharedMarkers.push(sharedMarker);
                });
                
                // Update status bar
                updateStatusBar();
                
                alert(`Imported ${pins.length} help requests from other users.`);
            } catch (error) {
                console.error('Error importing pins:', error);
                alert('Failed to import pins. Please make sure the file is a valid JSON file.');
            }
        };
    };
    
    input.click();
}

// Load sample shared pins (for demonstration)
function loadSamplePins() {
    // Clear existing shared markers
    sharedMarkers.forEach(marker => map.removeLayer(marker));
    sharedMarkers = [];
    
    // Add sample shared pins to the map
    const samplePins = [
        { lat: 40.7138, lng: -74.0050, message: "Need help with directions", timestamp: new Date().toISOString() },
        { lat: 40.7118, lng: -74.0070, message: "Lost and need assistance", timestamp: new Date().toISOString() },
        { lat: 40.7158, lng: -74.0030, message: "Medical emergency", timestamp: new Date().toISOString() }
    ];
    
    samplePins.forEach(pin => {
        const sharedMarker = L.marker([pin.lat, pin.lng]).addTo(map)
            .bindPopup(`<div><strong>Sample Help Request</strong><br>${pin.message}<br><em>This is a sample pin for demonstration.</em></div>`);
        sharedMarkers.push(sharedMarker);
    });
    
    // Update status bar
    updateStatusBar();
    
    alert('Sample pins loaded for demonstration. In a full implementation with a backend, these would be real pins from other users.');
}

// Update status bar with pin counts
function updateStatusBar() {
    document.getElementById('localPinsCount').textContent = helpMarkers.length;
    document.getElementById('sharedPinsCount').textContent = sharedMarkers.length;
    
    // Update connection status (shows offline for GitHub Pages version)
    const connectionStatus = document.getElementById('connectionStatus');
    connectionStatus.textContent = 'Offline (GitHub Pages)';
    connectionStatus.className = 'status-value offline';
}

// Add event listeners when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the map
    initMap();
    
    // Add event listeners to buttons
    document.getElementById('getLocationBtn').addEventListener('click', getUserLocation);
    document.getElementById('pinLocationBtn').addEventListener('click', pinCurrentLocation);
    document.getElementById('clearPinsBtn').addEventListener('click', clearAllPins);
    document.getElementById('requestHelpBtn').addEventListener('click', requestHelp);
    
    // Add event listeners for export/import buttons
    document.getElementById('exportPinsBtn').addEventListener('click', exportPins);
    document.getElementById('importPinsBtn').addEventListener('click', importPins);
    
    // Add event listener for sample pins button
    document.getElementById('loadSamplePinsBtn').addEventListener('click', loadSamplePins);
    
    // Load sample pins on startup for demonstration
    loadSamplePins();
});