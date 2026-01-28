var map = L.map('map').setView([51.505, -0.09], 14);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'  
}).addTo(map);

let zones = [
    {
        name: "Iligan City",
        lat: 8.2280,
        lng: 124.2410
    }
]
let location = [
    {
        name: "Medical Rotunda Park",
        lat: 8.230347811006784, 
        lng: 124.25091718699422,
    },
    {
        name: "StayLite Suites",
        lat: 8.22859578190717, 
        lng: 124.24774145178326,
    }
    {
        name: "MSU-IIT",
        lat: 8.2281,
        lng: 124.2450,
    }
]

locations.forEach(function(location) {
    L.marker([location.lat, location.lon]).addTo(map)
        .bindPopup(location.name)
        .openPopup();
}); 
zones.forEach(function(zone) {
    L.circle([zone.lat, zone.lon], {
        color: zone.color,radius: zone.radius,
        fillColor: zone.color,
        fillOpacity: 0.5,
    }).addTo(map).bindPopup(zone.name);});

