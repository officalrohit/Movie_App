let tableBody = document.querySelectorAll(".seats tbody");
const seatInfo = document.querySelector(".seat-info p");
const selectedSeat = document.querySelector(".selected-seats");
const popup = document.querySelector(".popup-wrapper");

let seatNum = null;
let seatsArr = [];

let selectedSeatType = null;
let currentSeatType = "";
tableBody.forEach((e) => {
  e.addEventListener("click", function (event) {
    let cell = event.target.closest("td");
    let tr = cell.parentElement;
    let firstEle = tr.firstElementChild;
    seatNum = firstEle.textContent + cell.textContent;

    if (cell.textContent > 0 && cell.textContent <= 13) {
      if (
        firstEle.textContent == "A" ||
        firstEle.textContent == "B" ||
        firstEle.textContent == "C"
      ) {
        currentSeatType = "Classic";
      } else if (
        firstEle.textContent == "D" ||
        firstEle.textContent == "E" ||
        firstEle.textContent == "F"
      ) {
        currentSeatType = "Prime";
      } else if (
        firstEle.textContent == "G" ||
        firstEle.textContent == "H" ||
        firstEle.textContent == "I"
      ) {
        currentSeatType = "Prime Plus";
      }

      if (seatsArr.includes(seatNum)) {
        const index = seatsArr.indexOf(seatNum);
        if (index !== -1) {
          seatsArr.splice(index, 1);
          cell.style = "background-color: #ffffff";
        }
        selectedSeat.innerHTML = "";
        seatsArr.forEach((e) => {
          let p = document.createElement("p");
          p.className = "seat-no";
          p.innerHTML = e;
          selectedSeat.appendChild(p);
        });
        if (seatsArr.length === 0) {
          selectedSeatType = null;
        }
      } else {
        if (selectedSeatType !== null && currentSeatType !== selectedSeatType) {
          popup.style = "display: flex";
          return;
        }
        selectedSeatType = currentSeatType;
        seatInfo.innerHTML = selectedSeatType;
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
    }
  });
});

document
  .querySelector(".popup-wrapper .ok-btn")
  .addEventListener("click", function () {
    popup.style = "display: none";
  });
