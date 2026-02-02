const API_KEY = "at_iDa5infRRvX7oGcrpIDKm1vEbRsGD";
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const ipAddressElement = document.getElementById("ip-address");
const locationElement = document.getElementById("location");
const timezoneElement = document.getElementById("timezone");
const ispElement = document.getElementById("isp");

const map = L.map("map");
const markerIcon = L.icon({
    iconUrl: "./images/map-pin.png",
    iconSize: [46, 56],
    iconAnchor: [23, 56],
});
let marker = null;

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>contributors'
}).addTo(map);

function setMap(lat, lng) {
    map.setView([lat, lng], 13);
    if (marker) {
        marker.setLatLng([lat, lng]);
    } else {
        marker = L.marker([lat, lng], { icon: markerIcon }).addTo(map);
    }
}

function setResults(data) {
    ipAddressElement.textContent = data.ip || "--";
    const locationParts = [data.location.city, data.location.region, data.location.country]
        .filter(Boolean)
        .join(", ");
    locationElement.textContent = locationParts || "--";
    timezoneElement.textContent = data.location.timezone ? `UTC ${data.location.timezone}` : "--";
    isp.textContent = data.isp || "--";
}

async function fetchIpData({ ip = "", domain = "" } = {}) {
    const params = new URLSearchParams({
        apiKey: API_KEY,
        ipAddress: ip,
        domain: domain,
    });

    const response = await fetch(`https://geo.ipify.org/api/v2/country,city?${params.toString()}`);
    if (!response.ok) {
        throw new Error("Failed to fetch IP data.");
    }

    return response.json();
}

function isIpAddress(value) {
    const ipRegex = /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;
    return ipRegex.test(value);
}

form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) {
        return;
    }
    try {
        const data = await fetchIpData(isIpAddress(value) ? { ip: value } : { domain: value });
        setResults(data);
        setMap(data.location.lat, data.location.lng);
    } catch (error) {
        console.error(error);
        alert("Could not find that IP address or domain.");
    }
});

async function init() {
    try {
        const data = await fetchIpData();
        setResults(data);
        setMap(data.location.lat, data.location.lng);
    } catch (error) {
        console.error(error);
    }
}

init();// start the app.







