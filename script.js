// Global variables
let map;
let currentPositionMarker = null;
let helpMarkers = [];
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

// Add event listeners when the page loads
document.addEventListener('DOMContentLoaded', function() {
    // Initialize the map
    initMap();
    
    // Add event listeners to buttons
    document.getElementById('getLocationBtn').addEventListener('click', getUserLocation);
    document.getElementById('pinLocationBtn').addEventListener('click', pinCurrentLocation);
    document.getElementById('clearPinsBtn').addEventListener('click', clearAllPins);
    document.getElementById('requestHelpBtn').addEventListener('click', requestHelp);
});