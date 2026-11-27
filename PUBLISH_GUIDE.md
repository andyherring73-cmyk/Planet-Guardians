# Planet Guardians — Beginner's Publishing Guide (Online Web App → Google Play)

Your `planet-guardians/` folder is now **100% ready for online hosting and Google Play packaging**.

## What's Inside This Repository
- `index.html` — The complete 8-biome game covering every continent (with Explorer & Field Ops modes + Google Play Families Parental Gate)
- `manifest.json` — Tells Android your game's title, icons, colors, and full-screen display mode
- `sw.js` + `offline.html` — Online-first service worker with a friendly reconnect page if internet drops
- `privacy.html` — Ready-to-host Privacy Policy (configured with `andyherring73@gmail.com`)
- `icons/icon-512.png`, `icon-192.png`, `icon-maskable-512.png` — Full-bleed Android & PWA app icons
- `store-assets/feature-graphic-1024x500.png` — Exact `1024×500` Google Play Store feature banner
- `.nojekyll` — Tells GitHub Pages to serve `.well-known/` without Jekyll stripping dotfiles
- `.well-known/assetlinks.json` — Template for hiding the browser address bar once you generate your Google Play package

---

## Step 2: Turn On GitHub Pages (Free HTTPS)

1. Open your repository on GitHub: [https://github.com/andyherring73-cmyk/Planet-Guardians](https://github.com/andyherring73-cmyk/Planet-Guardians)
2. Go to **Settings → Pages → Build and deployment**:
   - **Source**: **Deploy from a branch**
   - **Branch**: **`main`** and folder **`/ (root)`**
   - Click **Save**.
3. Wait ~1–2 minutes and refresh the Pages settings screen. Your live game URL will be:
   `https://andyherring73-cmyk.github.io/Planet-Guardians/`
   And your Privacy Policy URL will be:
   `https://andyherring73-cmyk.github.io/Planet-Guardians/privacy.html`

---

## Step 3: Package for Google Play with PWABuilder (No Coding!)

1. Go to [https://www.pwabuilder.com](https://www.pwabuilder.com).
2. Paste `https://andyherring73-cmyk.github.io/Planet-Guardians/` and click **Start**.
3. Click **Package for Stores** → choose **Android (Google Play)** → **Generate Package**.
   - Keep **Trusted Web Activity (TWA)** selected.
   - Choose a clean Package ID (for example: `com.andyherring.planetguardians`).
4. Download the `.zip` file. Inside you'll find:
   - **`*.aab`** — This is the Android App Bundle you upload to Google Play.
   - **`signing.keystore`** & `signing-key-info.txt` — **Save these safely!** You'll need them if you ever rebuild the wrapper.
   - **`assetlinks.json`** — Replace `.well-known/assetlinks.json` with this file and push to GitHub. *Note: After uploading your `.aab` to Google Play, Google generates a Play App Signing SHA-256 fingerprint under **Play Console → Setup → App signing** — add that SHA-256 fingerprint into `assetlinks.json` too!*

> **Important Tip for Hiding the Chrome URL Bar on GitHub Pages:**
> Android always verifies Digital Asset Links at the **domain root** (`https://andyherring73-cmyk.github.io/.well-known/assetlinks.json`), not inside a subfolder like `/Planet-Guardians/.well-known/assetlinks.json`. To make the Chrome address bar disappear completely on Android:
> - **Option 1 (Free on GitHub):** Create a tiny public repo named `andyherring73-cmyk.github.io` with GitHub Pages enabled (`main` / root) containing just `.nojekyll` and `.well-known/assetlinks.json`.
> - **Option 2:** Connect a custom domain to `Planet-Guardians`, or host on Netlify/Cloudflare Pages where your repo sits at the site root automatically.

---

## Step 4: Submit on Google Play Console

1. Register at [https://play.google.com/console](https://play.google.com/console) (one-time $25 USD fee).
2. Click **Create app**:
   - Name: **Planet Guardians**
   - App or game: **Game** | **Free**
3. Upload your **Store Listing** assets:
   - App icon: `icons/icon-512.png`
   - Feature graphic: `store-assets/feature-graphic-1024x500.png`
   - Screenshots: Take 2–4 screenshots from your phone or browser (e.g., World Map, Coral Reef, Mangrove Storm Shield, and Real-World Impact dossier).
4. Complete **App Content** declarations:
   - **Privacy Policy**: Paste `https://<your-site>/privacy.html`
   - **Data Safety**: Select **No** (no user data collected or shared)
   - **Content Rating**: Complete the quick IARC questionnaire (will rate **Everyone**)
   - **Target Audience**: Select kids & all ages (our built-in Parental Gate + zero ads/tracking satisfies Google Play Families Policy!)
5. Upload your `.aab` file:
   - **Personal developer accounts**: Start a **Closed Testing** track and invite 12 friends/family testers to opt in for 14 days (required by Google for new personal accounts), then apply for Production release.
   - **Organization accounts**: Submit directly to Production!
