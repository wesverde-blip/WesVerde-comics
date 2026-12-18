# Wes Verde Comics

A small, responsive static site for publishing the Wes Verde webcomic. It uses plain HTML, CSS, and JavaScript—no build tools or dependencies.

## Sidebangs and Heartbreak

The home page links to `sidebangs-and-heartbreak/`, which contains the latest comic and archive. Comic pages live under `comics/sidebangs-and-heartbreak/`. Update `comics.js` to add episodes to the series archive.

## Home page

The root `index.html` is a series selector linking to Sgt Verde and Sidebangs and Heartbreak.

## Sgt Verde: Zombie Slayer

The home page links to `sgt-verde/`, which lists all four series. Each series has its own page and displays episodes vertically in reading order. To add an episode, put its image in `comics/sgt-verde/series-N/` and add the filename to the matching list in `sgt-verde/series.js`. Episode numbers are read from filenames such as `ep23_title.jpg` or `sgt_verde_407.jpg`.

## Hosting

This site is configured for GitHub Pages from the root of the `main` branch. The public site will be available at:

https://wesverde-blip.github.io/WesVerde-comics/

The first deployment can take a few minutes. To use a custom domain later, add it in the repository's **Settings → Pages** and follow GitHub's DNS instructions.
