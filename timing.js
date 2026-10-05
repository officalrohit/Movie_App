import { theaterData } from "./data.js";
const theatersContainer = document.querySelector(".theaters");

theaterData.map((e) => {
  let getSelectedCity = localStorage.getItem("selectedCity");
  if (e.city == getSelectedCity) {
    e.theaters.map((item) => {
      let createDiv = document.createElement("div");
      createDiv.innerHTML = `
      <div>
      <p class = "name">${item.name}</p>
      <span>${item.address}</span>
      </div>
      <div class = "timings"></div>
      `;
      theatersContainer.appendChild(createDiv);
    });
  }
});

let timingsArr = [
  "09:00 AM",
  "11:30 Am",
  "02:00 PM",
  "04:30 PM",
  "07:00 PM",
  "9:30 PM",
  "11:59 PM",
];

let timingsDiv = document.querySelectorAll(".timings");
timingsDiv.forEach((item) => {
  
  timingsArr.map((e) => {
    let timeSelect = document.createElement("div");
    timeSelect.className = 'time'
    timeSelect.innerHTML = e;
    item.appendChild(timeSelect);

  });  
});

let allTime = document.querySelectorAll('.time')

allTime.forEach(e => {
  e.addEventListener('click', function () {
    window.location.href = "/seats.html";
    localStorage.setItem('selectTime', e.innerHTML)
    localStorage.setItem('selectedTheater', e.parentElement.parentElement.querySelector('.name').innerHTML)
  })
})