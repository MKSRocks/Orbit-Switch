# Orbit Switch

A one-button orbital survival game from MKS Entertainment. Open index.html with orbit.js beside it. Tap the playfield or press Space to launch and change rings. Survive each mine to score. The best score lasts until reload.

## Simulation

The Canvas renderer draws in a ship-relative frame. The simulation advances at 120 Hz with bounded catch-up after stalls. Radial transitions take 19 ticks and can reverse mid-flight. Angular speed rises with score and caps at 2.4 radians per second. Each gate is 1.25 radians from its neighbour, leaving time to cross even at top speed.

## Test

Run node test.cjs using Node 22 or newer. Injected random values exercise a direct impact, immutable game-over state and a long alternating-lane run.
