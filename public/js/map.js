const map = L.map('map').setView(
    [listing.geometry.coordinates[1], listing.geometry.coordinates[0]],
    12
);

// OpenStreetMap tiles
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);

// Marker
const marker = L.marker([
    listing.geometry.coordinates[1],
    listing.geometry.coordinates[0]
]).addTo(map);

// Popup
marker.bindPopup(`
    <h4>${listing.title}</h4>
    <p>Exact location will be provided after booking</p>
`).openPopup();