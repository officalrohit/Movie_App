import { movieData } from "./data.js";
const days = document.querySelector("#select-day");
const selectedDate = document.querySelector('#select-day');

let dates = [];

function addDate() {
  for (let i = 0; i < 3; i++) {
    let date = new Date();
    date.setDate(date.getDate() + i);

    const dateOnly = date.toISOString().split("T")[0];
    dates.push(dateOnly);
  }

  days.innerHTML = dates.map(
    (day) => `
    <option value=${day}>${day}</option>
    `,
  );
}

addDate();

const classicFirstRow = document.querySelector(".classic-table .first-row");
const classicSecondRow = document.querySelector(".classic-table .second-row");
const classicThirdRow = document.querySelector(".classic-table .third-row");
const primeFirstRow = document.querySelector(".prime-table .first-row");
const primeSecondRow = document.querySelector(".prime-table .second-row");
const primeThirdRow = document.querySelector(".prime-table .third-row");
const primePlusFirstRow = document.querySelector(
  ".prime-plus-table .first-row",
);
const primePlusSecondRow = document.querySelector(
  ".prime-plus-table .second-row",
);
const primePlusThirdRow = document.querySelector(
  ".prime-plus-table .third-row",
);

const classicRowA = ["A"];
const classicRowB = ["B"];
const classicRowC = ["C"];
const primeRowA = ["D"];
const primeRowB = ["E"];
const primeRowC = ["F"];
const primePlusRowA = ["G"];
const primePlusRowB = ["H"];
const primePlusRowC = ["I"];

function createRow() {
  for (let i = 1; i <= 13; i++) {
    classicRowA.push(i);
    classicRowB.push(i);
    classicRowC.push(i);
    primeRowA.push(i);
    primeRowB.push(i);
    primeRowC.push(i);
    primePlusRowA.push(i);
    primePlusRowB.push(i);
    primePlusRowC.push(i);
  }

  classicFirstRow.innerHTML = classicRowA.map((a) => `<td>${a}</td>`).join("");

  classicSecondRow.innerHTML = classicRowB.map((b) => `<td>${b}</td>`).join("");

  classicThirdRow.innerHTML = classicRowC.map((c) => `<td>${c}</td>`).join("");

  primeFirstRow.innerHTML = primeRowA.map((d) => `<td>${d}</td>`).join("");

  primeSecondRow.innerHTML = primeRowB.map((e) => `<td>${e}</td>`).join("");

  primeThirdRow.innerHTML = primeRowC.map((f) => `<td>${f}</td>`).join("");

  primePlusFirstRow.innerHTML = primePlusRowA
    .map((g) => `<td>${g}</td>`)
    .join("");

  primePlusSecondRow.innerHTML = primePlusRowB
    .map((h) => `<td>${h}</td>`)
    .join("");

  primePlusThirdRow.innerHTML = primePlusRowC
    .map((i) => `<td>${i}</td>`)
    .join("");
}
createRow();

let storedCard = localStorage.getItem("card");

const cardObj = JSON.parse(storedCard);

if (storedCard) {
  const imageTag = (document.querySelector(".sidebar img").src = cardObj.image);
  const titleTag = (document.querySelector(".sidebar h4").textContent =
    cardObj.title);
  const lanTag = (document.querySelector(".sidebar p").textContent =
    cardObj.language);

     localStorage.setItem('selectedDate', selectedDate.value)
    document.querySelector('.date').innerHTML = selectedDate.value
  }

const classicType = document.querySelector(".classic-row .seat-type");
const primeType = document.querySelector(".prime-row .seat-type");
const primePlusType = document.querySelector(".prime-plus-row .seat-type");

const filterMovie = movieData.filter((movie) => {
  return movie.title.toLowerCase().includes(cardObj.title.toLowerCase());
});

filterMovie.map((e) => {
  classicType.innerHTML = `
  <span>${e.seat[0].type}</span>(${e.seat[0].price} + GST)
  `;
  primeType.innerHTML = `
  <span>${e.seat[1].type}</span> (${e.seat[1].price} + GST)
  `;
  primePlusType.innerHTML = `
  <span>${e.seat[2].type}</span> (${e.seat[2].price} + GST)
  `;
});

selectedDate.addEventListener('change', function () {
  document.querySelector('.date').innerHTML = selectedDate.value
  localStorage.setItem('selectedDate', selectedDate.value)
})

export { filterMovie };
