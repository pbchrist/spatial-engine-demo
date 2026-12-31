# Spatial Engine — public synthetic demonstration

The event-to-world architecture behind a private spatial intelligence prototype, separated from sensor integrations and real-world observations.

**Live demo:** https://pbchrist.github.io/spatial-engine-demo/

The public edition includes the original deterministic Python world-state core and a browser-based synthetic simulation of its presence, motion, mood, revision and bounded memory behavior. The browser stores fictional event history locally when supported. The site sends no events or telemetry to a backend.

## Run

```sh
python3 -m http.server 8000
node test_core.js
python3 -m unittest -v test_world.py
```

Open http://localhost:8000. Move each slider and apply a fictional event. Reset clears the demo state. No camera, microphones, real-world detection, biometric records, service addresses, private world state, computer vision model weights or production integrations are included. The top-view schematic is illustrative rather than a sensor reconstruction.

Built for ICONIC. https://iconic.onl/
