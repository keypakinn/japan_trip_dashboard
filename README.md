# Japan Trip Dashboard 2026

Personal mobile-first itinerary map for iPhone.

## Publish with GitHub Pages
1. Create a new GitHub repository (Public, because standard GitHub Pages sites are public).
2. Upload all files in this folder to the repository root: `index.html`, `manifest.json`, `sw.js`, `icon-180.png`.
3. In the repository, open Settings → Pages.
4. Under Build and deployment, choose Deploy from a branch.
5. Select `main` and `/(root)`, then Save.
6. Wait for GitHub Pages to publish and open the provided HTTPS URL in Safari on iPhone.
7. In Safari, tap Share → Add to Home Screen → Add.

## Notes
- Uses OpenStreetMap tiles via Leaflet; internet access is required for map tiles.
- Map connecting lines are sequence indicators, not road or rail geometry.
- Distances shown are approximate straight-line distances between pin coordinates, not walking distances.
- Google Maps links open place search or transit/walking directions for live routing.
- The source workbook still referenced TOHO HOTEL EBISU in some details. The dashboard uses Hotel Arashi Nippombashi 2 No.008 as the hotel pin; re-check hotel-to-station directions before travel.
- Approximate pin coordinates are used for visual orientation; verify exact entrance/gate locations in Google Maps.
