// Add new comics at the top of this list. See README.md for the image and entry format.
const comics = [];

const latestContainer = document.querySelector("#latest-comic");
const archiveContainer = document.querySelector("#comic-archive");

function makeComicImage(comic) {
  const image = document.createElement("img");
  image.src = comic.image;
  image.alt = comic.alt;
  image.loading = "lazy";
  return image;
}

if (comics.length > 0) {
  const latest = comics[0];
  const figure = document.createElement("figure");
  figure.append(makeComicImage(latest));
  const caption = document.createElement("figcaption");
  caption.textContent = `${latest.title} · ${latest.date}`;
  figure.append(caption);
  latestContainer.replaceChildren(figure);

  const cards = comics.map((comic) => {
    const article = document.createElement("article");
    article.className = "archive-card";
    const link = document.createElement("a");
    link.href = comic.image;
    link.setAttribute("aria-label", `Open ${comic.title}`);
    link.append(makeComicImage(comic));
    const title = document.createElement("h3");
    title.textContent = `${comic.title} · ${comic.date}`;
    article.append(link, title);
    return article;
  });
  archiveContainer.replaceChildren(...cards);
}
