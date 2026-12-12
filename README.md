# Sidcup Family Golf

A single-page frontend portfolio project inspired by [Sidcup Family Golf](https://sidcupfamilygolf.com/). It showcases the driving range, adventure golf, lessons, café and events through responsive layouts and scroll-driven animation. The site is an unofficial educational recreation by [Ashmit Sherigar](https://github.com/AshmitSherigar).

![Driving range poster from the current hero](assets/images/hero-poster.webp)

[View the original project screenshot](docs/project-preview.png). The screenshot shows the earlier layout.

## Features

- Responsive service cards with descriptions visible on touchscreens and links to the official venue.
- Fixed navigation with a keyboard-accessible mobile menu and in-page section links.
- A looping hero video with a poster, playback controls and automatic offscreen pause.
- A pausable facility ticker, GSAP and ScrollTrigger image reveals, subtle parallax, and a mouse-only cursor accent.
- Reduced-motion support and a readable layout with section links when JavaScript is disabled.

## Stack and local setup

HTML, CSS and vanilla JavaScript. GSAP and ScrollTrigger 3.15.0 are bundled locally. The site uses system fonts.

```sh
git clone https://github.com/AshmitSherigar/sidcupfamilygolf.git
cd sidcupfamilygolf
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). The site runs without a build step or package installation.

## Project structure

| Path | Contents |
| --- | --- |
| `index.html` | Page content, navigation and metadata |
| `style.css` | Responsive styles, visual states and CSS animation |
| `script.js` | Navigation, media controls and GSAP interactions |
| `assets/images/` | Hero poster and facility stills |
| `assets/videos/` | Optimised hero loop |
| `assets/icons/` | Project favicon |
| `assets/vendor/` | GSAP and ScrollTrigger |
| `docs/` | Original project screenshot |

## Deploy on Vercel

Commit and push the site files, including `assets/` and `docs/project-preview.png`. Import the GitHub repository and choose **Other**. Use the repository root and override the **Build Command** with an empty value. Keep the default **Output Directory**. After deployment, verify the social preview URL and add the production link to the README. [Vercel build settings](https://vercel.com/docs/builds/configure-a-build)

## Verification

Local checks cover case-sensitive asset paths, HTML IDs and fragment links, JavaScript syntax, image and video decoding, and simulated menu and media-control logic. Browser rendering was unavailable in the workspace. For preview acceptance, check the full page at 320, 360, 375, 390, 440, 768, 1024, 1440 and 1920 pixels. Check overflow, orientation and safe areas, keyboard focus and menu closure, video playback and poster fallback, ticker continuity, parallax, reduced motion, and hover and touch states. Review the console and network panel for failures, including remote images, and verify the GitHub, Instagram and social preview links in the published environment.

## Attribution and rights

Inspired by the [official Sidcup Family Golf website](https://sidcupfamilygolf.com/) and the [Sheryians Coding School tutorial](https://www.youtube.com/@sheryians). Visit the official site for current venue information and bookings.

The repository has no source code license file. The bundled animation libraries retain their upstream notices and are governed by the [GSAP Standard License](https://gsap.com/standard-license/). The venue photography, footage, derived stills and original screenshot contain third-party material. Public reuse permission remains unverified.
