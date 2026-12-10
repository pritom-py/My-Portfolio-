# Animation system

ParticleWave loads the React Three Fiber scene after an initial delay. WaveScene uploads an XZ grid to a BufferGeometry and updates a shader clock each frame. The vertex shader produces sinusoidal displacement and a Gaussian ridge. The fragment shader shapes circular sprites, using additive blending over a transparent canvas. Grid sizes are 2,592, 6,000, 12,096 and 24,000 points. Device pixel ratio is capped.

The point cloud uses demand rendering when the page is hidden, the wave scrolls out of view, the user pauses the wave, or the deterministic snapshot is requested. Reduced-motion preferences, software-only renderers, and WebGL failures use a static procedural SVG. Append ?wave=snapshot to capture a fixed shader time of 1.4 seconds. Use ?wave=animate to exercise the animated renderer in a test browser that uses software rendering. The nav entrance, headline translation, project hover, and archive reordering preserve a readable static state.
