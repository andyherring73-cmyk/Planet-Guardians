# Planet Guardians — Beginner's Publishing Guide (Online Web App → Google Play)

Your `planet-guardians/` folder is now **100% ready for online hosting and Google Play packaging**.

## What's Inside This Folder
- `index.html` — The complete 6-biome game (with Explorer & Field Ops modes + Google Play Families Parental Gate)
- `manifest.json` — Tells Android your game's title, icons, colors, and full-screen display mode
- `sw.js` + `offline.html` — Online-first service worker with a friendly reconnect page if internet drops
- `privacy.html` — Ready-to-host Privacy Policy (remember to add your email address near the bottom!)
- `icons/icon-512.png`, `icon-192.png`, `icon-maskable-512.png` — Full-bleed Android & PWA app icons
- `store-assets/feature-graphic-1024x500.png` — Exact `1024×500` Google Play Store feature banner
- `.well-known/assetlinks.json` — Template for hiding the browser address bar once you generate your Google Play package

---

## Step 2: Put Your Game Online for Free (HTTPS)

Before wrapping for Google Play, your game needs a public `https://` web address. Two super easy free choices:

### Option A — Netlify Drop (Fastest, 30 seconds)
1. Go to [https://app.netlify.com/drop](https://app.netlify.com/drop) (create a free account so you can update your site anytime).
2. Drag and drop this entire `planet-guardians/` folder onto the page.
3. Netlify instantly gives you a live HTTPS URL (like `https://planet-guardians.netlify.app`)!

### Option B — GitHub Pages (Best for long-term updates)
1. Push this folder to a public GitHub repository.
2. In your repository on GitHub, go to **Settings → Pages → Build and deployment**, pick **Deploy from a branch (`main` / `/ (root)`)**, and click **Save**.
3. Your live URL will appear in ~1 minute (`https://<your-username>.github.io/<repo-name>/`).

> **Quick Reminder:** Before publishing to Google Play, open `privacy.html` and replace `[Add your support email before publishing...]` with your real contact email.

---

## Step 3: Package for Google Play with PWABuilder (No Coding!)

1. Go to [https://www.pwabuilder.com](https://www.pwabuilder.com).
2. Paste your live HTTPS URL from Step 2 and click **Start**.
3. Click **Package for Stores** → choose **Android (Google Play)** → **Generate Package**.
   - Keep **Trusted Web Activity (TWA)** selected.
   - Choose a clean Package ID (for example: `com.yourname.planetguardians`).
4. Download the `.zip` file. Inside you'll find:
   - **`*.aab`** — This is the Android App Bundle you upload to Google Play.
   - **`signing.keystore`** & `signing-key-info.txt` — **Save these safely!** You'll need them if you ever rebuild the wrapper.
   - **`assetlinks.json`** — Copy this into your `.well-known/assetlinks.json` file (and re-upload to your website). *Note: After uploading your `.aab` to Google Play, Google generates a Play App Signing SHA-256 fingerprint under **Play Console → Setup → App signing** — add that SHA-256 fingerprint into `.well-known/assetlinks.json` too so the browser URL bar disappears completely!*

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
