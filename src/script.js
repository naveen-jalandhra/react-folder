let api = fetch(
  "https://newsapi.org/v2/top-headlines?country=us&category=business&apiKey=43ec8963144f4a2fa5da4bf8f03d4c5d"
)
  .then((response) => response.json()) // convert response to JSON
  .then((Data) => {
    console.log(Data);
    console.log(Data.articles);

    let articles = Data.articles;
    articles.forEach((artical, idx) => {
      console.log(idx, artical);
      let heading = artical.title;
      let imgSrc = artical.urlToImage;
      let content = artical.content;
      console.log(content);

      let articalSection = document.querySelector(".artical-section");
      let articalContainer = document.createElement("div");
      let articalImg = document.createElement("div");
      articalImg.classList.add("img-fitting");
      let articalText = document.createElement("div");
      articalImg.innerHTML = `<img src="${imgSrc}" alt="img">`;
      articalText.classList.add("artical-text-fitting");
      articalText.innerHTML = `<h2>${heading}</h2>`;
      articalContainer.classList.add("artical-box-fitting");
      articalContainer.appendChild(articalImg);
      articalContainer.appendChild(articalText);
      articalSection.appendChild(articalContainer);
    });
  })
  .catch((error) => {
    console.error("Error fetching data:", error);
  });
