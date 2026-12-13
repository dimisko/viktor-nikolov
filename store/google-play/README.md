# Google Play assets — Viktor Nikolov: Skopje Noir

| File | Play Console field | Spec |
|---|---|---|
| `icon/icon-512.png` | App icon | 512×512 PNG, opaque (Play rounds the corners itself) |
| `feature-graphic/feature-graphic-en.png` | Feature graphic (English listing) | 1024×500 PNG, no transparency |
| `feature-graphic/feature-graphic-mk.png` | Feature graphic (Macedonian listing) | 1024×500 PNG, no transparency |
| `screenshots/<lang>/phone/` | Phone screenshots | 6 × 1080×1920 (9:16) |
| `screenshots/<lang>/tablet-7in/` | 7-inch tablet screenshots | 6 × 1200×1920 |
| `screenshots/<lang>/tablet-10in/` | 10-inch tablet screenshots | 6 × 1600×2560 |
| `listing.md` | Title, short + full description, rating & data-safety answers | EN + MK |

`<lang>` is `en` (default listing) or `mk` (add Macedonian under *Store presence → Main store listing → Manage translations*).

Upload screenshots in file-name order (1 → 6).
The icons, feature graphics and screenshots are generated from the real game: run `npm run store-assets` after UI changes (see `scripts/store-assets.mjs`).
