# Wes Verde Comics

A small, responsive static site for publishing the Wes Verde webcomic. It uses plain HTML, CSS, and JavaScript—no build tools or dependencies.

## Add a comic

1. Export a comic page as a web-friendly PNG, JPEG, or WebP image and add it under `comics/` (create the folder if needed). Use a short filename without spaces, such as `001-first-strip.webp`.
2. Open `comics.js` and add an entry at the **top** of the `comics` list:

   ```js
   {
     title: "The first strip",
     date: "2026-12-17",
     image: "comics/001-first-strip.webp",
     alt: "Describe what happens in the comic for readers using screen readers."
   },
   ```

3. Commit the image and `comics.js` changes to the `main` branch. GitHub Pages will publish the update automatically.

The first entry is displayed as the latest comic; all entries appear in the archive. Keep image paths relative to the repository root.

## Hosting

This site is configured for GitHub Pages from the root of the `main` branch. The public site will be available at:

https://wesverde-blip.github.io/WesVerde-comics/

The first deployment can take a few minutes. To use a custom domain later, add it in the repository's **Settings → Pages** and follow GitHub's DNS instructions.
