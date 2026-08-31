const movieData = [
  { img: "img/awarapan-banner.avif", title: "Awarapan 2", language: "Hindi" },
  {
    img: "img/spider_man_banner.jpg",
    title: "Spider man brand new day",
    language: "English,Hindi",
  },
  { img: "img/batwara_banner.avif", title: "Batwara 1947", language: "Hindi" },
  {
    img: "img/the_end_of_oak_banner.avif",
    title: "The end of oak street",
    language: "Hindi,English",
  },
  {
    img: "img/insidious_banner.jpg",
    title: "Insidious out of the Further",
    language: "Hindi,English",
  },
  { img: "img/judaa.avif", title: "Judaa", language: "Punjabi" },
  {
    img: "img/paw_patrol.jpg",
    title: "Paw Patrol The Dino Movie",
    language: "English/Hindi",
  },
  {
    img: "img/yaar_jigree.avif",
    title: "Yaar Jigree Kasooti Degree",
    language: "Punjabi",
  },
  {
    img: "img/toxic.jpg",
    title: "Toxic A Fairy Tale For Grown ups",
    language: "Hindi",
  },
  { img: "img/7_dogs.avif", title: "7 Dogs", language: "Hindi" },
];

const containerDiv = document.querySelector(".container");

// render movies from data
function renderMovieData(data) {
  const movie = data
    .map(
      (item) => `
    <div class='card'>
     <img src=${item.img} alt="">
     <h4>${item.title}</h4>
     <p>${item.language}</p>
    </div>`,
    )
    .join("");
  containerDiv.innerHTML = movie;
}

renderMovieData(movieData);

const resultContainer = document.querySelector(".result-container");
const searchBox = document.querySelector(".search-box");
const suggestionDiv = document.querySelector(".suggestion");

// search logic
searchBox.addEventListener("input", function () {
  const searchValue = searchBox.value.trim();

  // filter movies based on the search value
  const result = movieData.filter((movie) => {
    return movie.title.toLowerCase().includes(searchValue.toLowerCase());
  });

  // check the condition before displaying suggestions
  if (searchValue.length !== 0) {
    suggestionDiv.style = "display: grid";
    suggestionDiv.innerHTML = result
      .map((item) => `<div>${item.title}</div>`)
      .join("");
  } else {
    suggestionDiv.innerHTML = "";
    suggestionDiv.style = "display: none";
  }

  // check the condition and display the search result
  if (searchValue.length === 0) {
    resultContainer.style = "display: none";
  } else {
    if (result.length === 0) {
      resultContainer.innerHTML = "Movie Not Found";
      resultContainer.style = "display: grid";
    } else {
      searchResult(result);
      resultContainer.style = "display: grid";
    }
  }
});

// suggestion click handler
suggestionDiv.addEventListener("click", function (event) {
  searchBox.value = event.target.innerHTML;
  const searchFilterResult = movieData.filter((movie) => {
    return movie.title.toLowerCase().includes(searchBox.value.toLowerCase());
  });
  console.log(searchFilterResult);
  suggestionDiv.style = "display:none";

  searchResult(searchFilterResult);
});

// search result render
function searchResult(data) {
  const searchMovie = data
    .map(
      (item) => `
      <div class='card'>
      <img src=${item.img} alt="">
      <h4>${item.title}</h4>
     <p>${item.language}</p>
     </div>`,
    )
    .join("");
  resultContainer.innerHTML = searchMovie;
}
