# Wes Verde Comics

A small, responsive static site for publishing the Wes Verde webcomic. It uses plain HTML, CSS, and JavaScript—no build tools or dependencies.

## Add a comic

1. Export a comic page as a web-friendly PNG, JPEG, or WebP image under a series folder inside `comics/`.
2. Open `comics.js` and add an episode to the matching series, with a title, image path, and alt text.
3. Commit the image and `comics.js` changes to the `main` branch. GitHub Pages will publish the update automatically.

The first episode in `series` is displayed as the latest comic; all episodes appear in the archive. Keep image paths relative to the repository root.

## Hosting

This site is configured for GitHub Pages from the root of the `main` branch. The public site will be available at:

https://wesverde-blip.github.io/WesVerde-comics/

The first deployment can take a few minutes. To use a custom domain later, add it in the repository's **Settings → Pages** and follow GitHub's DNS instructions.
