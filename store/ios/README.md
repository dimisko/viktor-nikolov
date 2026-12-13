# App Store assets — Viktor Nikolov: Skopje Noir

| File | App Store Connect field | Spec |
|---|---|---|
| `icon/AppIcon-1024.png` | App icon (also goes into the Xcode asset catalog) | 1024×1024 PNG, no transparency, square corners (iOS rounds them) |
| `screenshots/<lang>/iphone-6.9in/` | iPhone 6.9" display (required) | 6 × 1320×2868 |
| `screenshots/<lang>/iphone-6.5in/` | iPhone 6.5" display | 6 × 1284×2778 |
| `screenshots/<lang>/ipad-13in/` | iPad 13" display (required if the app runs on iPad) | 6 × 2064×2752 |
| `listing.md` | Name, subtitle, promo text, keywords, age rating, privacy answers | EN |

App Store Connect has no Macedonian localization: use the `en` screenshots, or the `mk` ones if Macedonian players are the main audience.

## Before submitting
An iOS app needs a native wrapper project (e.g. PWABuilder's iOS package or Capacitor), built in Xcode on a Mac, and an Apple Developer account ($99/year).
Apple rejects apps that are "just a website" (guideline 4.2). Make sure the wrapper works offline at launch and feels like an app (no browser UI, no external links that leave the app).

The icon and screenshots are generated from the real game: run `npm run store-assets` after UI changes (see `scripts/store-assets.mjs`).
