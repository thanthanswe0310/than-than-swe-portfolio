# Than Than Swe — AI, ML & Data Engineering Portfolio + Blog

Built with **Astro 5** for **$0 hosting on GitHub Pages**:
**`https://thanthanswe0310.github.io/than-than-swe-portfolio/`**

## What's Included

- **Home (`/`)**: Recruiter-focused hero (tailored for AI/ML & Data Engineering roles in Canada), impact metrics, featured projects, latest blog posts, and grouped technical stack.
- **Projects (`/projects`)**: Interactive category filtering (`ML & Sensor Fusion`, `Data Engineering`, `Computer Vision`) + 3 full case studies pre-filled from your resume and linked to your public GitHub repositories:
  1. `src/content/projects/3d-rtls-sensor-fusion.md` — 3D Real-Time Location System (RTLS) & 60 Hz FastAPI Microservice
  2. `src/content/projects/enterprise-aws-data-lake-etl.md` — Enterprise Multi-Source ETL & AWS Data Lake Platform
  3. `src/content/projects/industrial-vision-safety-systems.md` — Industrial Zone-Based Computer Vision & Smart Construction Safety
- **Blog (`/blog`)**: Tag-filterable Markdown blog with syntax highlighting + 2 starter engineering articles + automatic `/rss.xml` feed.
- **About (`/about`)**: Full career timeline, skills matrix, and education.
- **Dark / Light Mode** toggle & responsive mobile design.

---

## Publish for Free on GitHub Pages (5 Minutes)

You **do not even need Node.js installed locally** to publish—GitHub Actions will automatically build and deploy the site for free whenever you push to `main`:

1. On GitHub (`thanthanswe0310`), create a **public** repository named **`than-than-swe-portfolio`** (leave it empty—do not initialize with a README).
2. Push this project folder from PowerShell:
   ```powershell
   cd C:\Users\info\.gemini\antigravity\scratch\than-than-swe-portfolio
   git init -b main
   git add .
   git commit -m "Initial Astro AI & Data Engineering portfolio"
   git remote add origin https://github.com/thanthanswe0310/than-than-swe-portfolio.git
   git push -u origin main
   ```
3. In your GitHub repo, go to **Settings → Pages → Build and deployment → Source** and choose **GitHub Actions**.
4. Wait ~1–2 minutes for the workflow in the **Actions** tab to finish. Your live site will be at:
   **`https://thanthanswe0310.github.io/than-than-swe-portfolio/`**

---

## Preview Locally (Optional)

If you want to preview edits locally on your computer:
1. Install Node.js LTS from [nodejs.org](https://nodejs.org/).
2. Run:
   ```powershell
   npm install
   npm run dev
   ```
3. Open `http://localhost:4321/than-than-swe-portfolio/`.

## How to Customize

- **Edit bio, links, skills, or experience**: Update `src/data/profile.ts`.
- **Add a new project**: Add a `.md` file in `src/content/projects/` (copy one of the existing 3 as a template).
- **Write a new blog post**: Add a `.md` file in `src/content/blog/`.
- **Add a downloadable Resume PDF**: Drop your Canadian-format PDF into `public/Than_Than_Swe_Resume.pdf` and link to `withBase('/Than_Than_Swe_Resume.pdf')`.
