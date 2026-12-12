# Google Reviews Carousel Widget (`<google-reviews-carousel>`)

A zero-dependency, Shadow DOM Web Component to showcase your Google Business Profile reviews in a responsive carousel or grid on any website (WordPress, Webflow, Wix, React, Next.js, or plain HTML).

![image](examples/screenshot.png)

## Features
- **True CSS Isolation:** Uses Shadow DOM (`mode: 'open'`) so host website styles never break the widget and widget styles never leak onto your site.
- **Responsive 3 / 2 / 1 Layout:** Automatically adapts across desktop, tablet, and mobile with touch-swipe, keyboard/button navigation, pagination dots, and hover-pausing autoplay.
- **Smart Filtering:** Filter by minimum star rating (`min-stars="5"`), require written comments (`require-text="true"`), and auto-truncate long testimonials with **Read more / Show less** toggles.
- **Flexible Data Modes:**
  1. **Static JSON URL** (`reviews-url="./reviews.json"`)
  2. **Inline JSON** (`<script type="application/json">...</script>`)
  3. **Live Places API (New) Proxy** (`api-endpoint="https://..."`) using the included Cloudflare Worker example.
- **Visual Configurator Included:** Open `editor/index.html` to customize colors, filters, and copy the embed snippet.

## Quickstart

```html
<script type="module" src="https://cdn.jsdelivr.net/gh/YOUR_USERNAME/google-reviews-widget/dist/reviews-widget.es.js"></script>

<google-reviews-carousel
  business-name="Riva Skin, Hair and Aesthetics clinic by Dr. Priyanka"
  rating="4.8"
  total-reviews="552"
  min-stars="5"
  require-text="true"
  layout="carousel"
  autoplay="5000"
  write-review-url="https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID"
  reviews-url="./examples/sample-reviews.json"
  style="--grw-accent: #0f766e; --grw-radius: 16px;">
</google-reviews-carousel>
```

## HTML Attributes

| Attribute | Default | Description |
| :--- | :--- | :--- |
| `business-name` | `Customer Reviews` | Header title displayed above the rating summary. |
| `rating` | `5.0` | Overall Google star score (e.g., `4.8`). |
| `total-reviews` | Review count | Total Google review count displayed in the header. |
| `min-stars` | `1` | Minimum star rating to display (`1` to `5`). |
| `require-text` | `true` | Set to `"false"` to include star-only ratings without written text. |
| `max-chars` | `165` | Character threshold before collapsing text behind a **Read more** toggle. |
| `layout` | `carousel` | `"carousel"` or `"grid"`. |
| `autoplay` | `0` | Auto-advance interval in milliseconds (e.g., `5000`). `0` disables autoplay. |
| `write-review-url` | `""` | Direct Google review link for the **Write a Review** CTA button. |
| `reviews-url` | `""` | Path or URL to a JSON file of reviews. |
| `api-endpoint` | `""` | URL to a Places API (New) proxy (see `examples/cloudflare-worker.js`). |

## CSS Custom Properties

Style the widget directly on the `<google-reviews-carousel>` tag:

- `--grw-accent`: Primary brand color (default `#0f766e`)
- `--grw-accent-hover`: Button hover color (default `#0d655e`)
- `--grw-accent-soft`: Avatar background tint (default `#f0fdfa`)
- `--grw-bg`: Outer container background (default `#f8fafc`)
- `--grw-card-bg`: Individual review card background (default `#ffffff`)
- `--grw-text`: Primary text color (default `#0f172a`)
- `--grw-text-muted`: Secondary/date text color (default `#475569`)
- `--grw-border`: Card & container border color (default `#e2e8f0`)
- `--grw-star`: Star icon color (default `#f59e0b`)
- `--grw-radius`: Card corner radius (default `16px`)

## Local Development & Build

```bash
npm install
npm run dev     # Launches the live configurator at /editor/index.html
npm run build   # Outputs dist/reviews-widget.es.js and dist/reviews-widget.umd.js
```

## Google Maps Platform Attribution & Policy Notes
If using the live **Places API (New)** proxy (`examples/cloudflare-worker.js`):
1. **Do not store or cache review text long-term**—Google Maps Platform Terms only permit caching the `place_id`.
2. **Keep Google attribution visible** alongside reviewer names and links back to Google Maps (`googleMapsUri`).

## License
MIT
