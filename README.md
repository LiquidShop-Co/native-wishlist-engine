# Native Wishlist Engine

> **Fast, login-free wishlists. No monthly fees.**

A blazing-fast Shopify wishlist that uses `localStorage` for guest users and Customer Metafields for logged-in users. Zero trackers, zero lag, zero monthly fee.

[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![Shopify OS 2.0](https://img.shields.io/badge/Shopify-OS%202.0-96BF48)](https://shopify.dev/docs/themes/os20)
[![Free Download](https://img.shields.io/badge/Download-Free-brightgreen)](https://liquidshop.co/script/native-wishlist-engine)

---

## The Problem

Wishlist apps require customers to create accounts, or they inject heavy tracker scripts to retain wishlist data. They cost $15/month just to let users save a product — and they own your customer data.

## The Solution

A seamless wishlist using **localStorage** for guest users and **Shopify Customer Metafields** for logged-in users. No external APIs, no trackers, no monthly cost.

---

## Features

- ✅ Guest wishlist using localStorage (works without an account)
- ✅ Persistent wishlist synced via Customer Metafields
- ✅ Heart icon integration on product and collection pages
- ✅ Dedicated wishlist page with add-to-cart integration
- ✅ Shareable wishlist links
- ✅ Zero external dependencies or trackers

## Tech Specs

| Property | Value |
|---|---|
| **Language** | Liquid + Vanilla JS + CSS |
| **Weight** | 4.2kb |
| **Theme Compat** | Shopify OS 2.0 (Dawn-ready) |
| **JS Required** | Yes (localStorage) |
| **API Version** | 2024-01+ |
| **Replaces** | Wishlist apps (~$15/mo) |

---

## Installation

### Option 1 — Self Install (Free)

1. Copy `section-wishlist.liquid` into your theme's `sections/` folder
2. Copy `wishlist.css` into your theme's `assets/` folder
3. Copy `wishlist.js` into your theme's `assets/` folder
4. Add a **Wishlist** page in Shopify Admin and assign the `wishlist` template
5. Add the heart button snippet to your product card template:
   ```liquid
   {% render 'wishlist-button', product: product %}
   ```
6. Reference assets in your theme layout:
   ```liquid
   {{ 'wishlist.css' | asset_url | stylesheet_tag }}
   {{ 'wishlist.js' | asset_url | script_tag }}
   ```

### Option 2 — Professional Installation ($20)

Let our team handle it within 24 hours.
👉 [Request Installation](https://liquidshop.co/script/native-wishlist-engine)

---

## File Structure

```
native-wishlist-engine/
├── section-wishlist.liquid   ← Wishlist page section (add to sections/)
├── wishlist.css              ← Styles (add to assets/)
├── wishlist.js               ← localStorage + metafield logic (add to assets/)
└── README.md
```

---

## License

MIT © [LiquidShop by Vsteq Softwares Private Limited](https://liquidshop.co)

Free to use, modify, and distribute. See [LICENSE](LICENSE) for full terms.

---

## More Free Tools

Visit **[liquidshop.co](https://liquidshop.co)** for the full collection of native Liquid tools that replace Shopify apps.
