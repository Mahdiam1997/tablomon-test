# Tablomon test storefront

Private sandbox for an interactive Tablomon storefront concept.

## Run locally

Open `index.html` in a modern browser. The project is buildless and has no npm runtime dependencies. Run the unit tests with:

```sh
npm test
```

## Included in this prototype

- Split layout with a fixed live artwork panel and a separately scrollable design flow on desktop; stacked layout on small screens.
- Interactive moon, star-map, city-map, and photo/audio design choices. Date, title, city, frame, and output format update the artwork preview.
- Birthday-moon preview with no file download control. The add-to-cart action stays disabled until the visitor approves the preview.
- Local browser cart and a demo admin drawer. These are not connected to an order database or account system.
- Local-only photo preview for the photo/audio design type; selected images are not uploaded.

## Production integrations still required

This is a front-end prototype. Checkout/payment, authenticated customer downloads, durable orders, upload storage, and print-ready file generation are not connected. A browser preview cannot be made impossible to screenshot or copy; this UI simply does not expose a download action before checkout.

Moon illumination is an estimate using the mean synodic month (29.5305888531 days) and a reference new moon. The U.S. Naval Observatory notes that a particular lunation can vary from its mean by up to seven hours; a production product should use a validated ephemeris or astronomy service when exact phase timing matters: https://aa.usno.navy.mil/downloads/c15_usb_online.pdf
