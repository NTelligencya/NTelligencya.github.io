# Waterfront Carousel teardown

An interactive 3D model of the crocodile carousel for CDU TAFE ICT and cyber security students. It shows how a Raspberry Pi, a driver board and a stepper motor turn the ride, and why a wired emergency stop works whatever the program is doing.

- **What it covers:** running and stopping the ride, speed from 1 to 12 rpm, the eight-part pattern on GPIO 17, 18, 27 and 22, the driver lamps, the 5 V motor supply, the emergency stop, and lifting the ride apart.
- **Source of the facts:** `../how-it-works/index.html`. Sizes, colours, board layouts and direction of turn are illustrative, and the page says so.
- **How to edit:** do not edit `index.html`; it is generated. Change the source files, run `sh rebuild.sh`, then `sh publish.sh`. They are kept outside this repository, in `skill-tests-waterfront-carousel/teardown/`. The numbers are in `kin.js` and the page text is in `live.js`.
- **Links in:** the Teardown models gallery on `/cyber-city/index.html#teardown-models`, and the carousel station page. **Links out:** the same two pages.
- **Built with:** three.js and the Teardown kit (MIT licence, elvarofficial and whaleyxbt). The page is one file and works offline.
- **Built and last changed:** 13 December 2026.
