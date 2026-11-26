# Bokyung (Nadia) Kim — academic website

A plain HTML/CSS/JS site; no framework, dependencies, or build step.

## Preview
Open this folder in VS Code and use the Live Server extension on index.html. Alternatively, run `python3 -m http.server 8000` in this folder and visit http://localhost:8000.

## Personalize before publishing
- Add your real photo as `assets/profile.jpg`. In index.html, replace the placeholder portrait div with the commented img element.
- Add your final public CV as `assets/CV.pdf`. The CV link appears automatically on an HTTP server once the PDF exists.
- Review the introductory wording and the proposed three research themes. These are draft descriptions, not finalized research statements. Add only publicly shareable details.
- Confirm your preferred public email and equal-contribution notation; update them in index.html as needed.
- The three HCI articles are labeled preprints, not accepted papers. Update their venue and author information when finalized.
- Change the CSS variables at the top of style.css to adjust colors.

## GitHub Pages
Create a public repository named YOUR-USERNAME.github.io. Upload the contents of this folder (not the folder itself) to its root, including `.nojekyll`. Go to Settings > Pages, select Deploy from a branch, choose main and / (root), and Save. Your site will be at https://YOUR-USERNAME.github.io/ once published.

Design: original implementation inspired by the content structure of https://micohan.github.io/ (not a copy of its source or visual assets).
