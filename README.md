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
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)

## Overview

### The challenge

Users should be able to:

- View the optimal layout for each page depending on their device's screen size
- See hover states for all interactive elements on the page
- See their own IP address on the map on the initial page load
- Search for any IP addresses or domains and see the key information and location

### Screenshot

![AJS IP Address Tracker](./images/Screenshot.png)

### Links

- Solution URL: [GitHub Repository](https://github.com/MercySupremeAJ/AJS-IP-ADDRESS-TRACKER)
- Live Site URL: [Live on Vercel](https://ajs-ip-address-tracker.vercel.app)

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties (CSS variables)
- Flexbox & CSS Grid
- Mobile-first workflow
- Glassmorphism design with `backdrop-filter`
- CSS keyframe animations (gradient shift, shimmer, slide-up, heartbeat)
- [Leaflet.js](https://leafletjs.com/) - Interactive map library
- [CartoDB Dark Matter Tiles](https://carto.com/basemaps/) - Dark-themed map tiles
- [IP Geolocation API](https://geo.ipify.org/) - IP address lookup
- [Font Awesome](https://fontawesome.com/) - Icons
- [Google Fonts (Rubik)](https://fonts.google.com/specimen/Rubik) - Typography

### What I learned

Working on this project strengthened my understanding of several key concepts:

**Glassmorphism with CSS:**
```css
.results {
    background: rgba(255, 255, 255, 0.08);
    backdrop-filter: blur(20px);
    -webkit-backdrop-filter: blur(20px);
    border: 1px solid rgba(255, 255, 255, 0.12);
}
```

**Staggered animations using CSS custom properties:**
```css
.result-item {
    animation: fadeInItem 0.5s ease-out calc(0.6s + var(--delay) * 0.1s) both;
}
```

**Smooth map transitions with Leaflet.js:**
```js
map.flyTo([lat, lng], 13, {
    duration: 1.8,
    easeLinearity: 0.25,
});
```

**Working with the IP Geolocation API**, including handling both IP address and domain name lookups, and implementing proper error handling with loading states.

### Continued development

Areas I want to continue improving on:

- Advanced CSS animations and transitions
- Working with third-party APIs and handling rate limits
- Progressive enhancement for accessibility
- Performance optimization for map-heavy applications

### Useful resources

- [Leaflet.js Documentation](https://leafletjs.com/reference.html) - The official docs for Leaflet, very helpful for understanding map methods like `flyTo()`.
- [IP Geolocation API Docs](https://geo.ipify.org/docs) - API documentation for the IP lookup service used in this project.
- [CSS Tricks - Glassmorphism](https://css-tricks.com/glassmorphism-css/) - Great guide on achieving the frosted glass effect with CSS.
- [MDN - CSS Animations](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animations/Using_CSS_animations) - Comprehensive reference for CSS keyframe animations.

## Author

- GitHub - [@MercySupremeAJ](https://github.com/MercySupremeAJ)
- Frontend Mentor - [@MercySupremeAJ](https://www.frontendmentor.io/profile/MercySupremeAJ)
