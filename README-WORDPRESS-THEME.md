# Tablomon Orbit WordPress Theme

An installable WordPress + WooCommerce theme prototype for Tablomon.

## Install
Upload `tablomon-orbit.zip` from **Appearance → Themes → Add New → Upload Theme**, then activate it. WooCommerce is needed for products, the cart and checkout.

## Edit in WordPress
- **Appearance → Customize → Tablomon | صفحه‌ی نخست**: hero, category heading, builder and moon copy, flower section, footer, accent color, Enamad/payment marks and WooCommerce product IDs.
- **Appearance → Customize → Site Identity**: logo and site name.
- **Appearance → Menus**: main/footer navigation.
- **Products → Categories / Products**: product category names, images, prices, files and inventory. Product categories with these slugs are recognized: `moon`, `star`, `musical`, `location`, `fingerprint`, `collage`, `custom`, `mug`.

The builder stores design type, date, city, size, mount style, output format and caption as WooCommerce cart/order metadata. For A6/A5/A4 the visitor can select tabletop or wall mounting; A3/A2 are wall mounted. The footer accepts Enamad/payment image URLs or safe HTML containing links and images.

This prototype estimates the moon phase and marks the preview as non-downloadable. Unique print-ready moon/wallpaper rendering for every date requires a separate image-rendering integration. Final digital downloads should be attached to the corresponding WooCommerce downloadable products.
