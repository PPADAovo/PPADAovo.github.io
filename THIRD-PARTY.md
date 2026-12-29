# Three.js

The self-hosted files in `vendor/` are Three.js 0.187.0 from the official npm `three` package, under the MIT license. See `vendor/THREE-LICENSE.txt`.

The 3D files are procedural solid meshes defined in `file-models.mjs`, rendered by `gallery-3d.mjs`. The site requires no runtime CDN for 3D rendering. Project covers use the existing images.

For development checks: `npm ci`, then `npm test`. Serve with an HTTP server (for example `python -m http.server 8765`) to preview ES modules. The production site remains a buildless GitHub Pages site.

# 연락처 아이콘

바닥글의 연락처 아이콘(`contact.js`)은 아래 아이콘 모음에서 가져왔다. 각 로고는 해당 회사의 상표다.

- YouTube · Instagram · Gmail: Simple Icons 16.39.0 (CC0 1.0) — https://simpleicons.org
- LinkedIn: Font Awesome Free 7.3.1 (CC BY 4.0) — https://fontawesome.com

# Black Han Sans

The header uses a WOFF2 subset of [Black Han Sans](https://github.com/google/fonts/tree/main/ofl/blackhansans) for the Korean lettering. Copyright 2015 The Black Han Sans Project Authors. Distributed under the [SIL Open Font License 1.1](vendor/BLACK-HAN-SANS-OFL.txt).

# Profile icons

The Claude, Gemini and OpenAI marks in `images/profile/` are from LobeHub Icons (MIT). See `images/profile/LICENSE`. Each mark belongs to its respective owner.
