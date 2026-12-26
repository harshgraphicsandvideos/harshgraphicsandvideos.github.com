# Harsh Graphics & Video — Publish, Security & Future Edit Guide

Tumcha portfolio folder (`harsh-graphics-portfolio/`) **100% static website** ahe — kontach database kiva paid server lagat nahi.
He folder tumhi **free** live karu shakta (Cloudflare Pages, Netlify, kiva Vercel var) ani nantar kadhi hi **2 minute madhe** update karu shakta.

---

## 1. Online Publish Kas Karaych (Standalone 284 MB Bundle Ready!)

Saglya **17 videos** chya web-optimized MP4 copies (`H.264`, `yuv420p`, `+faststart`, `720p`/`540p`) already [`assets/videos/`](assets/videos/) madhe tayar ahet!
- Original size: **7,767.5 MB (~7.8 GB)** → Compressed web size: **284.0 MB (-96% smaller!)**
- `data.js` already `./assets/videos/...mp4` la point karto — mhanje **purna folder 100% standalone ahe!**

### Best Free Hosting Options (Zero YouTube Branding)
- **Option A — Cloudflare R2 (Free 10 GB Storage, Zero Bandwidth Fees) + Cloudflare Pages (Recommended!):**
  - `assets/videos/` madhle 17 files **Cloudflare R2** bucket madhe drag & drop kara ani public URL (ud. `https://videos.harshgraphics.in/...`) `data.js` madhe swap kara.
  - Website (`index.html`, `styles.css`, `app.js`, `data.js`, `assets/thumbs/`, `assets/illustrations/`, `assets/software/`) Cloudflare Pages var host kara — super fast & free!
- **Option B — Netlify / GitHub Pages (Static Upload):**
  - *Tip:* Free static hosts madhe **25 MB** (Cloudflare Pages) kiva **100 MB** (GitHub Pages) per-file limit asto. Sadhya fakt **4 files** 25 MB peksha jasta ahet:
    - `aa-full-film.mp4` (`63.3 MB`)
    - `prajwalsinh-yashsvini-highlight.mp4` (`32.2 MB`)
    - `supriya-sushant-prewedding.mp4` (`27.6 MB`)
    - `vaibhav-aditi-highlight-1.mp4` (`27.3 MB`)
  - Baki saglya **13 files 25 MB peksha lahan** (5.3–22.1 MB) ahet! Tyamule GitHub Pages (`<100 MB` limit) var **17/17 direct upload** pan chalel, kiva future madhe hava asel tr `data.js` madhe YouTube Unlisted / Vimeo link paste karu shakta (`app.js` automatic embed karto!).

### Optional — Nantar YouTube / Vimeo Link Takaychi Asel Tr
1. [`data.js`](data.js) file VS Code / Notepad madhe open kara.
2. Kontyahi project chi `src:` line badlun YouTube/Vimeo link taka:
   ```js
   src: "https://youtu.be/ABC123xyz89",
   ```
   **Bs! Code madhe baki kahich badlav lagat nahi** — site automatically clean privacy-friendly player (`youtube-nocookie.com`) open karte!

### Step C — Website Live Kara (Free SSL + Fast CDN)
**Option 1 — Netlify (Saglyat Sopa — Drag & Drop)**
1. https://app.netlify.com/ var free account banva.
2. **Sites → Add new site → Deploy manually** var click kara.
3. Ha purna `harsh-graphics-portfolio` folder (note: **`assets/`**, `index.html`, `styles.css`, `app.js`, `data.js`, `_headers` sobat) drag & drop kara.
4. Lagech HTTPS (`https://...netlify.app`) live link milel!

**Option 2 — Cloudflare Pages + GitHub (Future updates sathi Best)**
1. GitHub var **Private Repository** banvun `harsh-graphics-portfolio` folder push kara.
2. https://pages.cloudflare.com/ → **Connect to Git** → repo select kara (Build command: blank, Output dir: `.`).
3. Nantar kadhi hi `data.js` edit karun GitHub var push kele ki **website 10 second madhe auto-update** hote!

**Option 3 — Custom Domain (ud. `harshgraphics.in`)**
- GoDaddy / Hostinger / Namecheap varun domain gheun Netlify kiva Cloudflare Pages madhe **Custom Domain** add kara — **SSL (padlock) free auto-renew** hoto.

---

## 2. Website Secure Kas Thevaych (Already Built-In + Tips)

| Security Feature | Status |
|---|---|
| **HTTPS / SSL Lock** | Cloudflare Pages / Netlify / Vercel var **free automatic** |
| **Security Headers (`_headers` & `vercel.json`)** | Clickjacking (`X-Frame-Options: DENY`), MIME-sniffing protection, strict CSP, HSTS already added! |
| **Right-Click Save & Download Button Block** | `<video>` var `controlsList="nodownload"`, `disablePictureInPicture`, ani cards/player var right-click disable kele ahet. |
| **Privacy-Enhanced YouTube Embed** | `youtube-nocookie.com` vaparla ahe tracking kami karnyasathi. |
| **GitHub Repo Safety** | `.gitignore` added; repository **Private** theva. |
| **Client Privacy (Watermark / Unlisted)** | Public portfolio videos var subtle **HARSH** corner watermark (je barech videos var already ahe!) theva ani original master files fakt SSD/Drive backup var safe theva. |
| **Optional: Password-Protected Link** | Fakt selective customers na link dakhvaychi asel tr Netlify Pro Password Protection kiva **Cloudflare Zero Trust Access (Free up to 50 users)** ON karu shakta. |

> **Honest Note:** Kontihi website 100% screen-recording thambvu shakat nahi. Mhanun real security = **Unlisted links + subtle logo watermark + HTTPS + clean original backup.**

---

## 3. Future Changes Kas Karaych (Everything Is in `data.js`)

| Kay badlayche ahe? | Kuthli file? | Kasa? |
|---|---|---|
| WhatsApp / Phone / Email / Address / Social links | `data.js` | Top var `STUDIO_CONTACT` madhe edit kara |
| Nava video add / remove karaycha | `data.js` | `PORTFOLIO_ITEMS` array madhe copy-paste kara (`title`, `category`, `duration`, `resolution`, `ratio`, `src`, `thumb`) |
| Marathi / Hindi / English text | `data.js` | `UI_COPY` (`mr`, `hi`, `en`) madhe edit kara |
| Colors / Fonts / Spacing | `styles.css` | Top var `:root` variables madhe edit kara (`--orange`, `--crimson`, `--bg`, etc.) |
| Website icon / Studio logo | `assets/harsh-logo.png` | Exact same name ne replace kara |
| Software icons | `assets/software/` | `premiere-pro.png`, `edius-x.png`, `final-cut-pro.png` replace kara |

### Local Test Command (Mac)
Terminal madhe run kara:
```bash
python3 "/Volumes/Extreme SSD/Antigravity/harsh-graphics-portfolio/serve.py"
```
Browser madhe open kara: `http://127.0.0.1:8787/harsh-graphics-portfolio/`
