# Glyphora & Glyphora Design — Owner's Guide

Welcome to your official website. This website is built with clean, lightweight static files (HTML, CSS, and modern JavaScript). It has **zero monthly subscriptions**, requires **no paid servers or databases**, and can be hosted **100% free** forever.

---

## 1. How to Preview the Site Locally

1. Open your project folder (`d:\Glyphora\The programing\`).
2. Double-click on `index.html`. It will instantly open in your default browser (Chrome, Edge, Firefox, Brave, Safari).
3. Click the **Design (01)** card to experience the crimson circle transition into **Glyphora Design**.
4. In the top-right corner of any page, click the **EN / عربي** toggle button to switch between English and Arabic.

---

## 2. How to Change Any Text or Services

You do not need to touch any code or HTML to change text.
Open the file **`content.json`** in any text editor (Notepad, VS Code, etc.):

* **To change your company slogan**: Find `"slogan": "[YOUR SLOGAN]"` and replace it with your approved slogan.
* **To change your contact email**: Find `"contactEmail": "[YOUR EMAIL]"` and replace it with your email.
* **To change the division name**: Find `"workingName": "Glyphora Design"`.
* **To edit or add services**: Find `"services": [...]` and change the titles or descriptions.
* Save the file and refresh your browser.

---

## 3. How to Add a New Portfolio Item

All portfolio items are controlled in **`content.json`** under `"portfolio": [...]`.

To add a new project:
1. Save your project image or vector (SVG, PNG, JPG, or WebP) in `assets/portfolio/`.
2. Open `content.json` and add a new item inside `"portfolio"`:
   ```json
   {
     "id": "my-client-project",
     "title": "Client Brand Name",
     "category": "Logos",
     "year": "2026",
     "kind": "client work",
     "isReal": true,
     "description": "Short 1-2 sentence description of what you designed.",
     "thumbnail": "../assets/portfolio/my-project.svg",
     "images": [
       "../assets/portfolio/my-project.svg"
     ]
   }
   ```
3. Save `content.json`. The new piece will automatically appear in your portfolio gallery and filters!

---

## 4. How to Host & Publish Your Website for Free

You can host this website completely free of charge with automatic HTTPS security:

### Option A: GitHub Pages (Recommended)
1. Create a free account on [GitHub.com](https://github.com).
2. Create a new repository named `glyphora` (or `username.github.io`).
3. Upload all the files in this folder to the repository.
4. Go to **Settings > Pages**, choose `main` branch and `/ (root)`, and click **Save**.
5. Your site is live immediately at `https://your-username.github.io/glyphora/`!

### Option B: Cloudflare Pages
1. Create a free account at [Cloudflare.com](https://cloudflare.com).
2. Go to **Workers & Pages > Create application > Pages**.
3. Drag and drop this folder directly into the Cloudflare browser uploader.
4. Your site will be published worldwide in seconds on Cloudflare's ultra-fast global CDN.

---

## 5. What You Still Need to Buy (Only the Domain)

Everything else (hosting, SSL security certificate, fonts, transitions, and code) is **100% free**.
The only thing you need to purchase when you are ready to launch publicly is:

* **Your Custom Domain Name** (e.g., `glyphora.com`):
  * Costs approximately $10 to $14 per year from standard registrars such as Cloudflare Registrar, Porkbun, or Namecheap.
  * Connect it to GitHub Pages or Cloudflare Pages with 1 click using custom domain settings.
