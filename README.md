# GetCostPrice — Android and iPhone app

A native app for **getcostprice.com**, built with Expo (React Native). It reads your published articles live from the website, so every new guide appears in the app automatically — no app update needed.

## What the app does

| Tab / screen | What it does |
|---|---|
| **Home** | Search bar, category shortcuts, calculator banner, and an endless list of the latest guides (pull down to refresh). |
| **Categories** | The 8 main sections. Each opens with its "complete guide" (pillar) and sub-category filters. |
| **Calculators** | All 8 free calculators, shown full-screen without the website's header, footer or ads. |
| **Saved** | Bookmarked guides, stored on the phone so they open **offline**. |
| **Article** | Clean reader with photos, tables you can swipe sideways, FAQ, sources, bookmark and share buttons. Links to other GetCostPrice guides open inside the app; source links open in an in-app browser. |
| **Search** | Searches every published guide as you type. |
| **About** | About, contact, privacy policy, disclaimer and terms (required by the app stores). |

Other details:
- Follows the phone's **light / dark mode** automatically.
- Lists and articles are cached, so the last-viewed content still shows with a weak or no connection.
- If the website itself is slow or blocked, the app automatically falls back to the WordPress.com copy of the same content.
- Collects **no personal data**, has no login and no tracking.

## 1. Try it on your phone (about 10 minutes)

You need a computer with [Node.js 20 or newer](https://nodejs.org) and the free **Expo Go** app on your phone (Play Store / App Store).

```bash
cd getcostprice-app
npm install
npx expo start
```

Scan the QR code with Expo Go (Android) or the Camera app (iPhone). The app opens on your phone and reloads when files change.

## 2. Build the real app files (no Mac or Android Studio needed)

Builds run on Expo's cloud servers (EAS). The free plan is enough to start.

```bash
npm install -g eas-cli
eas login                 # create a free account at expo.dev if you don't have one
eas init                  # links this project to your Expo account (adds a projectId)
```

**Android test file (APK you can install directly on any Android phone):**
```bash
eas build -p android --profile preview
```

**Store-ready files:**
```bash
eas build -p android --profile production   # .aab file for Google Play
eas build -p ios --profile production       # iPhone build (needs your Apple Developer account; EAS creates the certificates for you)
```

## 3. Publish to the stores

### Google Play — one-time $25
1. Create a developer account at [play.google.com/console](https://play.google.com/console).
2. Create the app "GetCostPrice", fill in the store listing from `STORE_LISTING.md`.
3. Upload the `.aab` (or run `eas submit -p android`).
4. New personal developer accounts must usually run a **closed test with at least 12 testers for 14 days** before going public. Check the current rule in Play Console when you sign up.

### Apple App Store — $99 per year
1. Enroll at [developer.apple.com](https://developer.apple.com/programs/) (an organization account needs a D-U-N-S number; an individual account does not).
2. Run `eas submit -p ios` — it uploads the build to App Store Connect.
3. Fill in the listing, screenshots and privacy answers from `STORE_LISTING.md`, then submit for review.

## 4. Updating the app later

- **New articles:** nothing to do — they appear automatically.
- **Small code or design changes:** `eas update` pushes them to installed apps without a store review.
- **Native changes** (new app icon, new native libraries, version bump): bump `version` in `app.json`, rebuild with `eas build`, and resubmit.

## Where to change things

| To change | Edit |
|---|---|
| Site address, categories, calculators, About links | `src/lib/config.ts` |
| Colors | `src/lib/theme.ts` |
| Article reading style (fonts, tables, dark mode) | `src/components/articleHtml.ts` |
| App name, icon, package IDs, version | `app.json` and `assets/` |

## Project structure

```
src/app/                 screens (Expo Router — each file is a screen)
  (tabs)/                Home, Categories, Calculators, Saved
  article/[id].tsx       article reader
  category/[id].tsx      category list with sub-category filters
  tool/[slug].tsx        calculator viewer
  search.tsx, about.tsx
src/components/          article cards, lists, article HTML template
src/lib/                 API client, offline saving, link routing, theme, config
```

App IDs: Android `com.getcostprice.app`, iOS `com.getcostprice.app`. Change them in `app.json` **before** the first store upload if you want different ones — they cannot be changed afterwards.
