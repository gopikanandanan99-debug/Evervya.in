# evervya.in — Evervya Jewels front page

A single, fast static page (plain HTML/CSS/JS, no build step) with an enquiry form that saves to **Supabase**.

```
index.html                    the page
assets/css/styles.css         styles (brand palette: midnight, royal blue, ivory, muted gold, burgundy)
assets/js/config.js           ← your Supabase URL + anon key, Instagram, WhatsApp
assets/js/main.js             header, scroll reveals, video tabs, enquiry form → Supabase
assets/img/, assets/video/    optimised images, the two "jewellery secrets" reels (EN + ML)
supabase/migrations/          SQL that creates the `enquiries` table with safe Row Level Security
robots.txt, sitemap.xml, CNAME (evervya.in), favicon.png
```

## 1. Push to GitHub
From inside this folder:
```bash
git init
git add .
git commit -m "Evervya front page"
git branch -M main
git remote add origin https://github.com/gopikanandanan99-debug/Evervya.in.git
git push -u origin main
```
(If you uploaded files on GitHub's website instead, drag the **contents** of this folder, not the folder itself, so `index.html` sits at the top level.)

## 2. Set up Supabase (2 minutes)
1. In your Supabase project, open **SQL Editor**, paste the contents of `supabase/migrations/20261129000000_create_enquiries.sql`, and click **Run**.
   This creates the `enquiries` table. Visitors can **only add** enquiries; nobody can read them with the public key.
2. Go to **Project Settings → API** and copy the **Project URL** and the **anon public** key.
3. Paste them into `assets/js/config.js` (`supabaseUrl`, `supabaseAnonKey`). Add your Instagram link and, optionally, a WhatsApp number. Commit and push.
   - The anon key is meant to be public. **Never** put the `service_role` key in this repo.
4. New enquiries appear in **Table Editor → enquiries**. Change `status` to `contacted` or `closed` as you reply.

## 3. Put it live on evervya.in
**Vercel** (recommended) or **Netlify**: import the GitHub repo. There's no build command, and the output directory is the repo root. Every push to `main` redeploys. Then add the domain `evervya.in` in the host's Domains settings and copy the DNS records it shows into your domain registrar.

**GitHub Pages** also works: go to repo Settings → Pages, choose Deploy from branch `main` / root. The included `CNAME` file sets `evervya.in`.

> Note: Supabase is the database here. It doesn't host websites, so the page itself goes on Vercel, Netlify or GitHub Pages.

## Content notes
- The only product shown is the Diana-inspired ring, using your own photo, unedited. The copy makes no claims about materials, gemstones or price; customers ask through the form.
- The footer says "Diana-inspired" describes design inspiration only, with no affiliation with the Royal Family or Garrard.
- The press photos from the Diana reel are **not** used on the site until their licences are confirmed.
- To add more products, copy the `featured` section in `index.html` and add photos to `assets/img/` (WebP, about 1024 px).
