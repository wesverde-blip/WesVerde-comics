// Keep episodes in each series in chronological order.
const series = [
  {
    title: "Sidebangs and Heartbreak",
    number: "Series 1",
    comics: [
      { title: "Episode 101", image: "comics/sidebangs-and-heartbreak/sidebangsandheartbreak_ep101.jpg", alt: "Episode 101 of Sidebangs and Heartbreak" },
      { title: "Episode 102", image: "comics/sidebangs-and-heartbreak/sidebangsandheartbreak_ep102.jpg", alt: "Episode 102 of Sidebangs and Heartbreak" },
      { title: "Episode 103", image: "comics/sidebangs-and-heartbreak/sidebangsandheartbreak_ep103.jpg", alt: "Episode 103 of Sidebangs and Heartbreak" },
      { title: "Episode 104", image: "comics/sidebangs-and-heartbreak/sidebangsandheartbreak_ep104.jpg", alt: "Episode 104 of Sidebangs and Heartbreak" },
      { title: "Episode 105", image: "comics/sidebangs-and-heartbreak/sidebangsandheartbreak_ep105.jpg", alt: "Episode 105 of Sidebangs and Heartbreak" },
      { title: "Episode 106", image: "comics/sidebangs-and-heartbreak/sidebangsandheartbreak_ep106.jpg", alt: "Episode 106 of Sidebangs and Heartbreak" },
      { title: "Episode 107", image: "comics/sidebangs-and-heartbreak/sidebangsandheartbreak_ep107.jpg", alt: "Episode 107 of Sidebangs and Heartbreak" },
      { title: "Episode 108", image: "comics/sidebangs-and-heartbreak/sidebangsandheartbreak_ep108.jpg", alt: "Episode 108 of Sidebangs and Heartbreak" },
      { title: "Episode 109", image: "comics/sidebangs-and-heartbreak/sidebangsandheartbreak_ep109.jpg", alt: "Episode 109 of Sidebangs and Heartbreak" },
      { title: "Episode 110", image: "comics/sidebangs-and-heartbreak/sidebangsandheartbreak_ep110.jpg", alt: "Episode 110 of Sidebangs and Heartbreak" }
    ]
  }
];

const latestContainer = document.querySelector("#latest-comic");
const archiveContainer = document.querySelector("#comic-archive");

function makeComicImage(comic) {
  const image = document.createElement("img");
  image.src = new URL(comic.image, document.currentScript.src).href;
  image.alt = comic.alt;
  image.loading = "lazy";
  return image;
}

const comics = series.flatMap((item) => item.comics.map((comic) => ({ ...comic, series: item.title, seriesNumber: item.number })));

if (comics.length > 0) {
  const latest = comics[comics.length - 1];
  const figure = document.createElement("figure");
  figure.append(makeComicImage(latest));
  const caption = document.createElement("figcaption");
  caption.textContent = `${latest.series} · ${latest.seriesNumber} · ${latest.title}`;
  figure.append(caption);
  latestContainer.replaceChildren(figure);

  const cards = comics.map((comic) => {
    const article = document.createElement("article");
    article.className = "archive-card";
    const link = document.createElement("a");
    link.href = new URL(comic.image, document.currentScript.src).href;
    link.setAttribute("aria-label", `Open ${comic.title}`);
    link.append(makeComicImage(comic));
    const title = document.createElement("h3");
    title.textContent = `${comic.series} · ${comic.title}`;
    article.append(link, title);
    return article;
  });
  archiveContainer.replaceChildren(...cards);
}
