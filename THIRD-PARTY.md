# Three.js

The self-hosted files in `vendor/` are Three.js 0.187.0 from the official npm `three` package, under the MIT license. See `vendor/THREE-LICENSE.txt`.

The 3D files are procedural solid meshes defined in `file-models.mjs`, rendered by `gallery-3d.mjs`. The site requires no runtime CDN for 3D rendering. Project covers use the existing images.

For development checks: `npm ci`, then `npm test`. Serve with an HTTP server (for example `python -m http.server 8765`) to preview ES modules. The production site remains a buildless GitHub Pages site.
