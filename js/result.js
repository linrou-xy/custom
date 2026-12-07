const MAX_PAGES = 99;
const folder = "images/";

const pages = document.getElementById("pages");
const empty = document.getElementById("empty");

function probe(number) {
  return new Promise((resolve) => {
    const src = folder + number + ".jpg";
    const image = new Image();
    image.addEventListener("load", () => {
      resolve({ number, src, width: image.naturalWidth, height: image.naturalHeight });
    }, { once: true });
    image.addEventListener("error", () => resolve(null), { once: true });
    image.src = src;
  });
}

function show(page) {
  const image = document.createElement("img");
  image.src = page.src;
  image.width = page.width;
  image.height = page.height;
  image.alt = "证书第 " + page.number + " 页";
  image.decoding = "async";
  pages.append(image);
}

async function loadPages() {
  for (let number = 1; number <= MAX_PAGES; number += 1) {
    const page = await probe(number);
    if (!page) {
      break;
    }
    show(page);
  }

  if (!pages.childElementCount) {
    empty.hidden = false;
  }
}

loadPages();
