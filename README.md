# Frontend Mentor - IP Address Tracker Solution

This is a solution to the [IP address tracker challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/ip-address-tracker-I8-0yYAH0). Frontend Mentor challenges help you improve your coding skills by building realistic projects.

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each page depending on their device's screen size
- See hover states for all interactive elements on the page
- See their own IP address on the map on the initial page load
- Search for any IP addresses or domains and see the key information and location

### Screenshot

![IP Address Tracker Screenshot](./images/screenshot.png)

### Links

- Solution URL: (https://github.com/MercySupremeAJ/AJS-IP-ADDRESS-TRACKER)
- Live Site URL: (https://ajs-ip-address-tracker.vercel.app)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- Mobile-first workflow
- [Leaflet.js](https://leafletjs.com/) - Interactive maps library
- [IP Geolocation API by IPify](https://geo.ipify.org/) - IP address geolocation

### What I learned

While building this project, I learned about integrating third-party APIs and working with interactive maps. One key lesson was avoiding JavaScript reserved words as variable names:

```js
// Don't use 'location' as it conflicts with window.location
const locationElement = document.getElementById("location");
```

I also learned how to work with the Leaflet.js library to display interactive maps:

```js
const map = L.map("map");
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    attribution: '&copy; OpenStreetMap contributors'
}).addTo(map);
```

## Mercy Ajoke Supreme

- Frontend Mentor - [@MercySupremeAJ](https://www.frontendmentor.io/profile/MercySupremeAJ)
