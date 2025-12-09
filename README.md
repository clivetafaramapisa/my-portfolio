# Clive Tafara Mapisa — Engineering Portfolio

**Live demo:** [clivemapisa.github.io](https://clivemapisa.github.io) (or your deployed URL)

A modern, responsive portfolio website showcasing electrical engineering projects, skills, and professional experience. Built with clean HTML/CSS/JavaScript — no dependencies, fully static, instant load times.

## Contents

```
my-portfolio/
├── index.html                      # Main portfolio website (single-page app)
├── README.md                       # This file
├── .gitignore                      # Git ignore patterns
├── deploy-to-github.ps1            # PowerShell deploy helper
├── projects/                       # Complete project source code
│   ├── 1-smart-home-automation.ino
│   ├── 2-power-grid-analysis.m
│   ├── 3-industrial-dashboard-backend.py
│   ├── 3-industrial-dashboard-frontend.html
│   ├── 4-plc-control-system.plc
│   ├── 5-renewable-energy-integration.m
│   ├── 6-stm32-firmware.c
│   ├── 7-data-analysis-tool.py
│   └── 8-pcb-circuit-design.kicad
```

## Quick Start (Local)

### Option 1: Open directly in browser (fastest)
Simply double-click `index.html` or drag it into your browser. No server needed — it works offline.

### Option 2: Run a local development server
If you want to test with a server (recommended for production simulation):

**Python 3:**
```powershell
cd "C:\Users\Dell\OneDrive\Desktop\my-portfolio"
python -m http.server 8000
# Then open http://localhost:8000 in your browser
```

**Node.js (if installed):**
```powershell
cd "C:\Users\Dell\OneDrive\Desktop\my-portfolio"
npx http-server .
# Server will run at http://localhost:8080
```

## Deploy to the Web (Free Options)

### 🟢 Option 1: GitHub Pages (Recommended)

**Why:** Free, reliable, integrates with Git, perfect for engineers who want version control.

**Steps:**

1. **Create a GitHub repo:**
   - Go to [github.com/new](https://github.com/new)
   - Name it `engineering-portfolio` or `YOUR_USERNAME.github.io`
   - Make it **public**
   - Click "Create repository"

2. **Push code from PowerShell:**
   ```powershell
   cd "C:\Users\Dell\OneDrive\Desktop\my-portfolio"
   
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   
   # Replace placeholders with your info:
   git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git
   git push -u origin main
   ```

3. **Enable GitHub Pages:**
   - Go to GitHub repo → **Settings** → **Pages**
   - Source: Select `main` branch, folder `/ (root)`
   - Click **Save**

4. **Your site is live:**
   - If repo is `YOUR_USERNAME.github.io`: `https://YOUR_USERNAME.github.io`
   - If repo is `engineering-portfolio`: `https://YOUR_USERNAME.github.io/engineering-portfolio`

---

### 🟢 Option 2: Netlify (Easiest, Drag-and-Drop)

**Why:** Zero Git required, automatic deploys, form handling, previews for PRs.

**Steps:**

1. Go to [app.netlify.com/drop](https://app.netlify.com/drop)
2. Drag the `my-portfolio` folder (or zip it first) into the page
3. **Done!** Netlify gives you a live URL instantly with HTTPS

**Optional — Connect Git for auto-deploys:**
- After initial drag-and-drop, link your GitHub repo in Netlify dashboard
- Every push to `main` auto-deploys your site

---

### 🟢 Option 3: Cloudflare Pages

**Why:** Super-fast CDN, best performance globally, Git integration.

**Steps:**

1. Push code to GitHub (see GitHub Pages steps above)
2. Go to [pages.cloudflare.com](https://pages.cloudflare.com)
3. Connect your GitHub account → select repo → deploy
4. Cloudflare publishes with automatic HTTPS + global CDN

---

### 🟢 Option 4: Vercel

**Why:** Built for modern web, great for future expansions (serverless functions), PR previews.

**Steps:**

1. Go to [vercel.com](https://vercel.com)
2. Sign in with GitHub, connect your portfolio repo
3. Click "Deploy" — Vercel auto-publishes

---

## Customize the Portfolio

### Edit Your Info

Open `index.html` in a text editor and update:

- **Name & headline** (line ~27):
  ```html
  <title>Your Name — Your Headline</title>
  ```

- **Contact info** (search for "Get In Touch"):
  - Email
  - Phone
  - LinkedIn URL

- **Skills, experience, projects** — modify the sections in HTML

### Connect Contact Form

Replace the Formspree placeholder with your form endpoint:

1. Go to [formspree.io](https://formspree.io)
2. Sign up and create a new form
3. Copy your form ID (e.g., `f_abc123xyz`)
4. In `index.html`, find the form action (search `formspree.io`):
   ```html
   <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
   ```

**Alternative: Use Netlify Forms** (if hosted on Netlify):
- Add `netlify` attribute to form tag
- Netlify handles submissions automatically

### Add Your GitHub Username

In the "GitHub" section (if added), update links:
```html
https://github.com/YOUR_USERNAME
```

### Customize Colors & Design

The site uses CSS variables. Edit the `:root` section (top of `<style>` tag):

```css
:root {
  --bg: #0a0a0a;           /* Background color */
  --text: #ffffff;         /* Text color */
  --text-secondary: #a0a0a0; /* Secondary text */
  --primary: #ffffff;      /* Primary accent */
  --border: rgba(255,255,255,0.1); /* Border color */
}
```

Change these hex codes to customize the dark theme.

---

## Project Files

All 8 projects have complete, working source code:

| Project | File | Language | Status |
|---------|------|----------|--------|
| Smart Home Automation | `1-smart-home-automation.ino` | Arduino C++ | Prototype |
| Power Grid Analysis | `2-power-grid-analysis.m` | MATLAB | Coursework |
| Industrial Dashboard Backend | `3-industrial-dashboard-backend.py` | Python/Flask | Development |
| Industrial Dashboard Frontend | `3-industrial-dashboard-frontend.html` | HTML/JavaScript | Development |
| PLC Control System | `4-plc-control-system.plc` | Ladder Logic | Development |
| Renewable Energy Integration | `5-renewable-energy-integration.m` | MATLAB | Research |
| STM32 Firmware | `6-stm32-firmware.c` | Embedded C | Testing |
| Data Analysis Tool | `7-data-analysis-tool.py` | Python/Data Science | Active |
| Circuit Design | `8-pcb-circuit-design.kicad` | KiCad | Prototype |

To explore a project locally, open the file in the appropriate IDE (Arduino IDE, MATLAB, VS Code, etc.).

---

## Performance & SEO

- **Instant load:** No build step, no dependencies, loads in milliseconds
- **Responsive:** Works on desktop, tablet, mobile
- **Accessible:** Semantic HTML, keyboard navigation
- **SEO-friendly:** Proper meta tags, structured content

---

## Browser Support

- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## Troubleshooting

**Contact form not sending?**
- Check Formspree form ID is correct
- Or switch to Netlify Forms if hosted on Netlify

**GitHub Pages not showing?**
- Verify Settings → Pages is enabled
- Wait 1-2 minutes after push
- Check repo is public

**Custom domain not working?**
- Verify DNS CNAME/A records point to hosting provider
- Check domain registrar settings

**Local server not loading?**
- Ensure Python 3 is installed: `python --version`
- Try port 3000 instead: `python -m http.server 3000`

---

## License

This portfolio is open-source. Feel free to modify and deploy for your own use. Attribution appreciated but not required.

---

## Next Steps

1. ✅ **Review the portfolio** — Open `index.html`, verify all content is accurate
2. ✅ **Choose a hosting option** — Pick GitHub Pages, Netlify, or Cloudflare Pages
3. ✅ **Deploy** — Follow the deploy steps above
4. ✅ **Share your URL** — Add to LinkedIn, GitHub, resume, etc.
5. ✅ **Monitor & iterate** — Update projects, skills, and achievements as you grow

---

**Built with:** HTML5 • CSS3 • Vanilla JavaScript  
**Last updated:** December 9, 2025  
**Author:** Clive Tafara Mapisa
