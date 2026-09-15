import { movieData } from "./data.js";
import { theaterData } from "./data.js";
const cityDiv = document.querySelector('.city select')
const containerDiv = document.querySelector(".container");

// render movies from data
function renderMovieData(data) {
  const movie = data
    .map(
      (item) => `
    <div class='card'>
     <img src=${item.img} alt="">
     <h4>${item.title}</h4>
     <p>${item.language.eng} ${item.language.hindi} ${item.language.pb}</p>
     <button class='book-btn' id =${item.id}>Book Now</button>
    </div>`,
    )
    .join("");
  containerDiv.innerHTML = movie;
}

cityDiv.innerHTML =  theaterData.map(e => `<option value = ${e.city}>${e.city}</option>`,).join('')
localStorage.setItem('selectedCity', cityDiv.value)

cityDiv.addEventListener('change', function () {
  localStorage.setItem('selectedCity', cityDiv.value)
})


if (containerDiv) {
  renderMovieData(movieData);
}

const resultContainer = document.querySelector(".result-container");
const searchBox = document.querySelector(".search-box");
const suggestionDiv = document.querySelector(".suggestion");

// search logic
if (searchBox) {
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
}

// suggestion click handler
if (suggestionDiv) {
  suggestionDiv.addEventListener("click", function (event) {
    searchBox.value = event.target.innerHTML;
    const searchFilterResult = movieData.filter((movie) => {
      return movie.title.toLowerCase().includes(searchBox.value.toLowerCase());
    });
    suggestionDiv.style = "display:none";

    searchResult(searchFilterResult);
  });
}
// search result render
function searchResult(data) {
  const searchMovie = data
    .map(
      (item) => `
      <div class='card'>
      <img src=${item.img} alt="">
      <h4>${item.title}</h4>
     <p>${item.language.eng} ${item.language.hindi} ${item.language.pb}</p>
     <button class='book-btn' id =${item.id}>Book Now</button>
     </div>`,
    )
    .join("");
  resultContainer.innerHTML = searchMovie;
}

let btn = document.querySelectorAll(".book-btn");

btn.forEach((e) => {
  e.addEventListener("click", function () {
    const elements = e.closest(".card");

    const card = {
      title: elements.querySelector("h4").textContent,
      image: elements.querySelector("img").src,
      language: elements.querySelector("p").textContent,
    };
    localStorage.setItem("card", JSON.stringify(card));
    window.location.href = "http://127.0.0.1:5500/Movie_App/timing.html";
  });
});
