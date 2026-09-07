import { filterMovie } from "./seats.js";
let tableBody = document.querySelectorAll(".seats tbody");
const seatInfo = document.querySelector(".seat-info p");
const selectedSeat = document.querySelector(".selected-seats");

let seatNum = null;
let seatsArr = [];

tableBody.forEach((e) => {
  e.addEventListener("click", function (event) {
    let cell = event.target.closest("td");
    let tr = cell.parentElement;
    let firstEle = tr.firstElementChild;
    seatNum = firstEle.textContent + cell.textContent;

    if (
      firstEle.textContent == "A" ||
      firstEle.textContent == "B" ||
      firstEle.textContent == "C"
    ) {
      seatInfo.innerHTML = "Classic";
    } else if (
      firstEle.textContent == "D" ||
      firstEle.textContent == "E" ||
      firstEle.textContent == "F"
    ) {
      seatInfo.innerHTML = "Prime";
    } else if (
      firstEle.textContent == "G" ||
      firstEle.textContent == "H" ||
      firstEle.textContent == "I"
    ) {
      seatInfo.innerHTML = "Prime Plus";
    }

    if (seatsArr.includes(seatNum)) {
      const index = seatsArr.indexOf(seatNum);
      if (index !== -1) {
        seatsArr.splice(index, 1);
        cell.style = "background-color: #fffff";
      }
      selectedSeat.innerHTML = "";
      seatsArr.forEach((e) => {
        let p = document.createElement("p");
        p.className = "seat-no";
        p.innerHTML = e;
        selectedSeat.appendChild(p);
      });
    } else {
      seatsArr.push(seatNum);
      selectedSeat.innerHTML = "";
      seatsArr.forEach((e) => {
        let p = document.createElement("p");
        p.className = "seat-no";
        p.innerHTML = e;
        selectedSeat.appendChild(p);
      });
      cell.style = "background-color: #ffc107";
    }
    if (seatsArr.length == 0) {
    }
  });
});
