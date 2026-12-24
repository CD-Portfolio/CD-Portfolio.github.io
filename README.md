# Khasan Khodjaev: portfolio

Static site in plain HTML, CSS and JavaScript. No build step, npm or external assets.

## Publish on GitHub Pages
1. Create a public repository named `CD-Portfolio.github.io`.
2. Upload the contents of this folder to the repository root, including the hidden `.nojekyll`.
3. In **Settings → Pages**, choose **Deploy from a branch**, `main`, `/ (root)`.
4. After a few minutes, open https://cd-portfolio.github.io/.

## Add your photo
Put a file named exactly `photo.jpg` (lowercase) next to `index.html`.
Use a 4:5 portrait crop, ideally 800 × 1000 px, under 200 KB, with your head and shoulders centred. A square photo also works, but its sides are cropped.
Remove location metadata before uploading. Until the file exists, the frame shows your initials.

## Edit sections
All text is in `index.html`. Find each section by its id:

| id | What to edit |
|---|---|
| `hero` | Name, focus, buttons |
| `about` | Paragraphs |
| `projects` | Toolchain steps and one `<article>` per project |
| `skills` | One `.panel` per group |
| `education` | Degree and coursework |
| `internship` | Dates, places, areas |
| `contact` | Links (also repeated in `hero`) |

The footer is at the end of the file. Colours are variables at the top of `styles.css`.
