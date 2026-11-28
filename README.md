# GIKI English Debate Team — OpenCourseWare

Static OpenCourseWare website for the GIKI English Debate Team, designed for zero-build deployment on **Cloudflare Pages**.

## Current Course: DT101

- **Module 1:** Introduction to the Debate Team *(Not shared publicly)*
- **Module 2:** Arguments (`dt101/module-2.html`)
- **Module 3:** Motions (`dt101/module-3.html`)
- **Module 4:** Speaker and Team Roles (`dt101/module-4.html`)
- **Module 5:** Rebuttals and Refutations (`dt101/module-5.html`)

## Test Locally

Run any static HTTP server from the repository root:

```bash
python3 -m http.server 8080
```

Then open [http://localhost:8080](http://localhost:8080) in your browser.

## Updating Content

### 1. Handout PDFs
Replace the placeholder PDFs in `assets/pdfs/` while keeping the same filenames (or update the `href`/`src` paths in the corresponding `dt101/module-*.html` file):
- `assets/pdfs/DT101-M2-Arguments-Handout.pdf`
- `assets/pdfs/DT101-M3-Motions-Handout.pdf`
- `assets/pdfs/DT101-M4-Roles.pdf`
- `assets/pdfs/DT101-M5-Rebuttals-And-Refutations.pdf`

### 2. YouTube Embeds
Open `videos.json` in the repository root and paste either the YouTube video ID (e.g., `dQw4w9WgXcQ`) or the full YouTube URL for each module (`module-2` through `module-5`). Leave a field as `""` to show a *"Lecture video coming soon."* placeholder.

### 3. Written Content
Edit the `<section class="content-card">` written notes block in each module HTML file.

## Deploy to Cloudflare Pages

1. Push this repository to GitHub/GitLab.
2. In Cloudflare Pages, create a new project connected to the repository.
3. Set **Framework preset** to `None`.
4. Leave **Build command** empty.
5. Set **Build output directory** to `/`.
6. Deploy.
