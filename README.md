# NOSTALGIA GAMING — NGG-25 (Valorant Creator Site)

A fast, animated single-page site for a Valorant content creator. **100% copyright-free** and free to host.

## Run it
Open `index.html` in any browser. No build step, no server, no dependencies.

## Files
```
index.html      Page structure & content
styles.css      Theme, layout & animations
script.js       Cart, menu, counters, particles, cursor
assets/
  favicon.svg   Browser tab icon (self-authored)
  hero-bg.svg   Angular hero backdrop (self-authored)
  og-image.svg  Social share card (self-authored)
  hero.mp4      (optional) drop your own clip here for a video background
```

## Assets & licensing — all free for commercial use
| Asset | Source | License |
|-------|--------|---------|
| favicon / hero-bg / og-image | **Self-authored SVG** (in this repo) | Yours — no attribution, no restrictions |
| Fonts: **Anton**, **Chakra Petch** | Google Fonts | Open Font License — free for commercial use |
| Agent/map visuals | CSS gradients + Unicode emoji | No license needed |

> ⚠️ This site uses **no Riot Games / Valorant artwork** (that art is copyrighted). The footer notes it is *"Not affiliated with Riot Games."* Keep it that way to stay copyright-safe.

## Swap in your own media (optional)
- **Hero video** — save a clip as `assets/hero.mp4` (record your own, or grab a free clip from [Pexels](https://www.pexels.com/videos/) / [Pixabay](https://pixabay.com/videos/) / [Coverr](https://coverr.co) — all free for commercial use).
- **Photos** — free, no-attribution sources: [Unsplash](https://unsplash.com), [Pexels](https://pexels.com), [Pixabay](https://pixabay.com).
- **Featured video** — to embed one inline, in `index.html` replace the featured `<a>` poster with:
  `<iframe src="https://www.youtube.com/embed/YOUR_VIDEO_ID"></iframe>`

## Wired links
- YouTube → `https://www.youtube.com/@ngg-25`
- Twitch / X / Instagram / Discord / TikTok → placeholders (`#`) — paste your URLs in the footer + mobile menu.

## Cart
The merch cart is fully functional client-side (add/remove, quantity, total, saved in `localStorage`).
Checkout is a demo — connect it to your store or Stripe Checkout when ready.
