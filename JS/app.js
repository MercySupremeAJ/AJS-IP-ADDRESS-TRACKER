// ================================================
// AJS IP Address Tracker — Main Application Script
// ================================================

const API_KEY = "at_iDa5infRRvX7oGcrpIDKm1vEbRsGD";
const form = document.getElementById("search-form");
const input = document.getElementById("search-input");
const ipAddressElement = document.getElementById("ip-address");
const locationElement = document.getElementById("location");
const timezoneElement = document.getElementById("timezone");
const ispElement = document.getElementById("isp");
const loadingOverlay = document.getElementById("loading-overlay");
const resultsCard = document.getElementById("results-card");

// ===== Map Setup =====
const map = L.map("map", {
    zoomControl: false,
});

// Add zoom control to bottom-right
L.control.zoom({ position: "bottomright" }).addTo(map);

const markerIcon = L.icon({
    iconUrl: "./images/map-pin.png",
    iconSize: [46, 56],
    iconAnchor: [23, 56],
});
let marker = null;

// Dark-themed map tiles (CartoDB Dark Matter)
L.tileLayer("https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png", {
    attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>',
    subdomains: "abcd",
    maxZoom: 19,
}).addTo(map);

// ===== Loading State =====
function showLoading() {
    loadingOverlay.classList.add("active");
}

function hideLoading() {
    loadingOverlay.classList.remove("active");
}

// ===== Map Update =====
function setMap(lat, lng, isInitial = false) {
    if (isInitial) {
        map.setView([lat, lng], 13);
    } else {
        map.flyTo([lat, lng], 13, {
            duration: 1.8,
            easeLinearity: 0.25,
        });
    }

    if (marker) {
        marker.setLatLng([lat, lng]);
    } else {
        marker = L.marker([lat, lng], { icon: markerIcon }).addTo(map);
    }
}

// ===== Display Results =====
function setResults(data) {
    ipAddressElement.textContent = data.ip || "--";

    const locationParts = [
        data.location.city,
        data.location.region,
        data.location.country,
    ]
        .filter(Boolean)
        .join(", ");

    locationElement.textContent = locationParts || "--";
    timezoneElement.textContent = data.location.timezone
        ? `UTC ${data.location.timezone}`
        : "--";
    ispElement.textContent = data.isp || "--";

    // Re-trigger result-item animations
    const items = resultsCard.querySelectorAll(".result-item");
    items.forEach((item) => {
        item.style.animation = "none";
        item.offsetHeight; // force reflow
        item.style.animation = "";
    });
}

// ===== API Fetch =====
async function fetchIpData({ ip = "", domain = "" } = {}) {
    const params = new URLSearchParams({
        apiKey: API_KEY,
        ipAddress: ip,
        domain: domain,
    });

    const response = await fetch(
        `https://geo.ipify.org/api/v2/country,city?${params.toString()}`
    );

    if (!response.ok) {
        throw new Error("Failed to fetch IP data.");
    }

    return response.json();
}

// ===== Input Validation =====
function isIpAddress(value) {
    const ipRegex =
        /^(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)(\.(25[0-5]|2[0-4]\d|1\d{2}|[1-9]?\d)){3}$/;
    return ipRegex.test(value);
}

// ===== Form Submit Handler =====
form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const value = input.value.trim();
    if (!value) return;

    showLoading();
    try {
        const data = await fetchIpData(
            isIpAddress(value) ? { ip: value } : { domain: value }
        );
        setResults(data);
        setMap(data.location.lat, data.location.lng);
    } catch (error) {
        console.error(error);
        alert("Could not find that IP address or domain. Please try again.");
    } finally {
        hideLoading();
    }
});

// ===== Initialize App =====
async function init() {
    showLoading();
    try {
        const data = await fetchIpData();
        setResults(data);
        setMap(data.location.lat, data.location.lng, true);
    } catch (error) {
        console.error(error);
        ipAddressElement.textContent = "Unavailable";
        locationElement.textContent = "Unavailable";
        timezoneElement.textContent = "Unavailable";
        ispElement.textContent = "Unavailable";
        // Default map to center of the world
        map.setView([0, 0], 2);
    } finally {
        hideLoading();
    }
}

init();
