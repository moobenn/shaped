# SHAPED — your calorie & deficit tracker 📷🔥

A self-contained iPhone web-app (PWA) that does what Cal AI does — snap or type your plate, get calories + macros, watch your daily rings fill, and track your weekly deficit toward your abs goal — **without a subscription**. Everything runs on your phone; your data never leaves the device.

---

## What it does

- **Log a plate two ways**
  - **Type it** (always free, works offline): one ingredient per line —
    ```
    1 tbsp olive oil
    3 eggs
    200g chicken breast
    1 cup rice
    1 scoop whey
    ```
    It parses each line against a **58-food nutrition database** (built from USDA values and double-checked), then shows editable rows you can fix (qty, unit, food) before saving.
  - **Snap it with AI** (optional): take a photo and Gemini estimates the foods + calories. This uses a **free** Google AI key (Gemini free tier ≈ 1M tokens/day). No key = button stays hidden, app stays 100% free.
- **Activity rings** (Apple-style): Calories left, Protein, Sleep, Steps — update live as you log.
- **Today's deficit** vs your maintenance (TDEE), so you always know how far under you are.
- **Weekly recap**: 7-day deficit, estimated fat loss (kg + lb/week), average calories & protein, a calorie bar chart, day-by-day list, weight trend, and a **projection with an ETA to your goal weight**.
- **All local**: stored in your browser. Export a backup anytime.

Your defaults are pre-loaded: male, 23, 169 cm, 70 kg, very active → **maintenance ≈ 2,552 kcal**, target **1,700 kcal / 150 g protein**, goal weight editable in Settings.

---

## 📲 Install it on your iPhone (3 minutes)

The app needs to be served over **https** to install as a real offline app. Easiest path, no account, no command line:

### Option A — Netlify Drop (recommended, free, 60 seconds)
1. On your Mac, open **https://app.netlify.com/drop** in a browser.
2. Drag the whole **`shaped`** folder onto the page.
3. Netlify gives you a URL like `https://shaped-xyz.netlify.app`.
4. On your **iPhone**, open that URL in **Safari**.
5. Tap the **Share** button → **Add to Home Screen** → **Add**.
6. Open SHAPED from your home screen. It now runs fullscreen, offline, like a native app. 🎉

### Option B — I deploy it for you
If you have a Vercel account connected, just say **"deploy SHAPED"** and I'll push it live and hand you the URL.

### Option C — Try it instantly on your Mac (no install)
```bash
cd ~/Desktop/SAC/shaped
python3 -m http.server 8732
```
Open `http://localhost:8732` in your browser. (Camera + add-to-home-screen need Option A/B; this is just for a quick look.)

> Tip for the camera: on iPhone the **📷 Camera** button opens the camera directly; **🖼️ Library** picks an existing photo.

---

## Turning on AI photo estimates (optional)

1. Get a **free** Google AI (Gemini) key at **aistudio.google.com/apikey** — sign in with Google → *Create API key*. It looks like `AIza…`.
2. In SHAPED: **Settings → AI photo estimate** → paste the key, keep **Gemini 2.0 Flash**, **Save**.
3. Now in **Add plate**, after you add a photo, an **"Estimate from photo"** button appears.

Uses Google's **free tier** (~1M tokens/day — plenty for daily photo logging). The key is stored only on your device and is sent only to Google. Tip: in Google AI Studio you can restrict the key to your site's domain for extra safety.

---

## Back up your data

Settings → **Export backup** saves a JSON file. **Import** restores it. Do this before clearing Safari data or switching phones — localStorage can be wiped by the browser.

---

## Files

| File | Purpose |
|---|---|
| `index.html` | App shell + all styling |
| `app.js` | Logic: parser, rings, stats, deficit math, AI call |
| `db.js` | 58-food verified nutrition database |
| `manifest.webmanifest` | PWA install metadata |
| `sw.js` | Service worker (offline cache) |
| `icons/` | App icons |
| `test/harness.js` | Headless test suite (`node test/harness.js`) |

---

*SHAPED is a personal tracking tool. Calorie and body-fat figures are estimates for guidance, not medical advice. The goal: get shaped without starving.*
