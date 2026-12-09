# NextStop

A responsive metro ticketing web app built with plain HTML, CSS and JavaScript.

**Live site:** https://ahadiqbal213.github.io/nextstop/

![NextStop preview](og-image.png)

## About

NextStop lets passengers book a ticket in seconds, browse all 17 stations across four
lines, check live service updates, report lost items, and submit complaints — with no
account required. It is a fully static front-end project: one shared stylesheet and one
shared script power every page.

## Features

- **Dashboard** — welcome screen with sample tickets and live service-delay news
- **Booking** — choose line, station and fare, then confirm a ticket
- **Terminals** — station finder for all 17 stations across four lines
- **Lost & Found** — report a lost item or browse found items
- **Complaints** — submit feedback with a category and details
- Responsive layout for phone, tablet and desktop
- Accessible focus states and reduced-motion support

## Tech stack

- HTML5
- CSS3 (custom properties, grid, flexbox)
- Vanilla JavaScript — no frameworks, no build step

## Project structure

```
index.html        Dashboard
booking.html      Ticket booking
terminals.html    Stations & terminal finder
lost-found.html   Lost & Found
complaints.html   Complaints form
style.css         Shared styles
script.js         Shared JavaScript
logo.jpg          Logo
map.png           Network map
og-image.png      1200x630 social preview image
```

## Run locally

Clone the repository and open `index.html` in a browser. No build step or server required.

## Notes

This is a front-end project: form submissions are handled client-side and are not stored
on a server.

## Author

**ahadiqbal213** — https://github.com/ahadiqbal213
