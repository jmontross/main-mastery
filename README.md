## main-mastery

`main-mastery` is my public hub for the work I’m doing across a few different domains — a place to snapshot active projects, areas of mastery, and the tools I use to teach and build.

This repo is intentionally light on source code. Most of the real projects are private (or under wraps for talks/presentations), but this gives you a guided tour and a way to reach me.

### Areas of mastery

- **Juggling**: Teaching progression from first throws to more complex patterns, designing practice plans that keep people engaged, and breaking down “impossible” skills into approachable steps.
- **Linguistics**: Working with language structure, phonetics, and learning strategies; turning dense concepts into clear explanations and visualizations.
- **Mathematics**: Problem solving, abstraction, and connecting formal math to practical problems and visual intuition.
- **SQL & data**: Modeling data, writing clear and efficient queries, and turning raw information into something you can reason about and visualize.
- **Software**: Building interfaces, internal tools, and data-heavy applications with attention to UX, correctness, and maintainability.

You can explore a visual overview of these domains on the `main-mastery` page linked from the site’s home (`index.html`).

### Current projects (high level)

- **History research visualization**  
  Private project focused on turning complex historical research into clear, interactive visuals. This will be presented later this year; for now, the public materials are limited to high-level summaries and selected images.

- **Construction industry software (home remodels & roofing)**  
  Tools to help contractors and homeowners navigate estimates, scopes of work, and project tracking for remodels and roofing jobs — with an emphasis on clarity, risk reduction, and better communication.

- **Amazon ecosystem software**  
  Software around the Amazon ecosystem, from listing and operations support to analytics and automation, tuned for real workflows rather than just dashboards.

- **Beef organs commerce**  
  Work on selling beef organs, including flow for education, trust, and logistics. This combines content, UX, and backend processes to make something niche feel approachable.

### How to view this

- Open `index.html` in a browser to see the main single-page portfolio.
- Use the link from that page to open the dedicated **Main Mastery** view, which focuses specifically on the domains where I’ve taught and built expertise.

### Contact

If you’re interested in any of these areas — collaborating, hiring, or just talking shop — the contact links on `index.html` are the best way to reach me.

# Personal Single-Page Portfolio

This repository contains a single-page personal site built with plain HTML, CSS, and a touch of vanilla JavaScript. It is designed to showcase skills, projects, and personality in a clean, responsive layout suitable for GitHub Pages.

The page leans into a light-hearted git theme, with a recurring **`main` vs `master`** pun woven into the hero section, footer, and console easter eggs. The idea: this site is your `main` branch, while the old `master` just keeps an eye on the commits.

## Files

- `index.html` — main single-page layout with semantic sections for hero, skills, projects, timeline, and contact.
- `style.css` — responsive, mobile-first styling using modern layout techniques (flexbox and grid).
- `script.js` — minimal JavaScript for smooth scrolling, a simple skill filter, and a small console message.

## Running locally

No build step is required.

- **Option 1**: Open `index.html` directly in your browser (double-click or use “Open File”).
- **Option 2 (recommended)**: Serve the folder with a lightweight static server (e.g. `python -m http.server`) and open `http://localhost:8000` in your browser.

## Deploying to GitHub Pages

1. Commit and push this repository to GitHub, ensuring your default branch is `main`.
2. In your GitHub repo, go to **Settings → Pages**.
3. Under **Source**, select:
   - **Branch**: `main`
   - **Folder**: `/ (root)`
4. Click **Save**.
5. After a short build, your site will be available at the GitHub Pages URL shown in the settings (something like `https://<username>.github.io/<repo-name>/`).

Any new commits you push to `main` will automatically update the live site—just like shipping to production on your favorite branch.

