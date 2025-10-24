# **App Name**: OnRoute Bus UI Demo

## Core Features:

- Home Page UI: Display an interactive map with simulated bus locations.
- Bus Info Drawer: Show bus details in a slide-up drawer when a bus marker is clicked.
- Seat Selection Screen: Implement seat selection UI with animated transitions.
- Booking Confirmation Modal: Display a confirmation modal after seat selection.
- Dummy Data Simulation: Load and display bus data from a local JSON file (`/src/data/buses.js`).
- Bus Movement Simulation: Simulate bus movement on the map using `setInterval` and random coordinates.
- Filter Buses: Filter buses to show users buses on routes that fit their specifications, with fake filter based on the dummy list.

## Style Guidelines:

- Primary color: Seafoam green (#73B1A3) for a fresh, trustworthy, and mobile-native-feeling interface.
- Background color: Pale seafoam (#E0F4F1) to complement the primary color in a light scheme, evoking calm and safety.
- Accent color: Forest green (#3D7064) for CTAs and selected states; gives good contrast on the pale background.
- Font: 'Poppins' sans-serif, weights 400, 500, 600 (as per the user's explicit instructions) for all text. Note: currently only Google Fonts are supported.
- Use same icons as the mockup, focusing on clarity.
- Mobile-first layout with breakpoints at 375px, 768px, and 1024px as specified.
- Cards and buttons with a smooth 12-16px border radius as specified.
- Subtle animations for button interactions using Framer Motion scale effects.
- Smooth transitions for the bus info drawer, seat selection overlay, and booking confirmation modal.
- Map bus markers will have a subtle pulsing animation.