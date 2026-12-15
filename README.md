# Flight tracker

A phone web app that tracks the flight you're on using your phone's GPS. It works in airplane mode.

- Virtual 3D world (state/province borders, Great Lakes, cities, clouds) with a modeled 3D airliner; Chase, Top and Route cameras; drag to orbit, pinch to zoom
- Ground speed, altitude, heading, distance flown and distance to go, arrival time, nearest town
- Find my flight: matches your GPS position, altitude and heading against live public ADS-B data (adsb.lol, airplanes.live) to suggest which aircraft you are on, then tracks it and fills in the route
- Everything is bundled, so it works with no internet after the first load
- Add to Home Screen to install it like an app

3D: three.js (bundled in `lib/`, MIT license). Borders, lakes and coastlines: Natural Earth (public domain).
