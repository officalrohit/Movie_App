import { foodData, movieData, theaterData } from "./data.js";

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
    document.querySelector(".booking-detail").style = "display: grid";
    document.querySelector(".seat-empty-state").style = "display: none";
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
        ticketPricing();
        if (seatsArr.length === 0) {
          selectedSeatType = null;
          document.querySelector(".seat-info .type").innerHTML = "";
          document.querySelector(".net-price span").innerHTML = "";
          document.querySelector(".booking-detail").style = "display: none";
          document.querySelector(".seat-empty-state").style = "display: grid";
          document.querySelector(".order-food").classList.remove("active");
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
        ticketPricing();
        cell.style = "background-color: #ffc107";
      }
    }
    localStorage.setItem('seatArr', JSON.stringify(seatsArr))
    localStorage.setItem('selectedSeatType', selectedSeatType)
  });
  
});


const movieName = document.querySelector(".movie-name");
const netPrice = document.querySelector(".net-price span");
const gstAmt = document.querySelector(".gst-amt");
const totalPrice = document.querySelector(".total-price");
const subTotal = document.querySelector(".subtotal");
const convFeeAmt = document.querySelector(".conv-fee-amt");
const convFeeGst = document.querySelector(".conv-fee-gst-amt");
const grandTotal = document.querySelector(".grand-total-amt");

function ticketPricing() {
  const findMovie = movieData.filter((movie) => {
    return movie.title
      .toLowerCase()
      .includes(movieName.innerHTML.toLowerCase());
  });
  let rupeeSymbol = "&#8377; ";

  function calculation(rate) {
    netPrice.innerHTML = rupeeSymbol + rate.toFixed(2);
    let gst = (rate * 18) / 100;
    gstAmt.innerHTML = rupeeSymbol + gst.toFixed(2);
    let totalAmount = Math.round(rate + gst);
    totalPrice.innerHTML = rupeeSymbol + totalAmount;

    let subTotalAmt = totalAmount;
    subTotal.innerHTML = subTotalAmt;

    let convAmount = ((subTotalAmt * 15) / 100).toFixed(2);
    convFeeAmt.innerHTML = convAmount;

    let feeGstAmount = ((convAmount * 18) / 100).toFixed(2);
    convFeeGst.innerHTML = feeGstAmount;

    let grandTotalAmount =
      subTotalAmt + Number(convAmount) + Number(feeGstAmount);
    grandTotal.innerHTML = grandTotalAmount.toFixed(2);

    localStorage.setItem('grandTotal', grandTotalAmount)
    localStorage.setItem('subTotal', subTotalAmt)
  }

  if (currentSeatType == "Classic") {
    let rate = findMovie.map((e) => e.seat[0].price);
    let finalRate = rate[0] * seatsArr.length;
    calculation(finalRate);
  } else if (currentSeatType == "Prime") {
    let rate = findMovie.map((e) => e.seat[1].price);
    let finalRate = rate[0] * seatsArr.length;
    calculation(finalRate);
  } else if (currentSeatType == "Prime Plus") {
    let rate = findMovie.map((e) => e.seat[2].price);
    let finalRate = rate[0] * seatsArr.length;
    calculation(finalRate);
  }

  document.querySelector(".net-price p").innerHTML =
    `Net Price (${seatsArr.length} x Tickets)`;
}

document.querySelector(".ok-btn").addEventListener("click", function () {
  popup.style = "display: none";
});

const proceedBtn = document.querySelector(".proceed-btn");
const orderFood = document.querySelector(".order-food");

proceedBtn.addEventListener("click", function () {
  orderFood.classList.add("active");
  foodRender();
  proceedBtn.style = 'display: none'
  document.querySelector('.seats').style = 'display: none'
});

const foodContainer = document.querySelector(".food-container");
const vegCheckbox = document.querySelector(".veg-switch input");
const nonVegCheckbox = document.querySelector(".nonVeg-switch input");

function foodRender() {
  vegCheckbox.addEventListener("change", function (event) {
    if (event.target.checked) {
      nonVegCheckbox.checked = false;
      let vegItems = foodContainer
        .querySelectorAll(".veg")
        .forEach((e) => (e.style = "display: flex"));
      let nonVegItems = foodContainer
        .querySelectorAll(".nonVeg")
        .forEach((e) => (e.style = "display: none"));
    } else {
      foodContainer
        .querySelectorAll(".nonVeg")
        .forEach((e) => (e.style = "display: flex"));
    }
  });

  nonVegCheckbox.addEventListener("change", function (event) {
    if (event.target.checked) {
      vegCheckbox.checked = false;
      let nonVegItems = foodContainer
        .querySelectorAll(".nonVeg")
        .forEach((e) => (e.style = "display: flex"));
      let vegItems = foodContainer
        .querySelectorAll(".veg")
        .forEach((e) => (e.style = "display: none"));
    } else {
      foodContainer
        .querySelectorAll(".veg")
        .forEach((e) => (e.style = "display: flex"));
    }
  });

  let i = 0;

  function foodRender() {
    foodData.forEach((e) => {
      let div = document.createElement("div");
      div.className = `${e.type}`;
      let data = `
      <img src='${e.img}'>
      <div>
      <p>${e.name}</p>
      <span>${e.price}</span>
      </div>
      <div class="cart-item">
      <button class="minus">-</button>
      <span class="quantity-number">${i}</span>
      <button class="plus">+</button>
      </div>
      `;
      div.innerHTML = data;

      foodContainer.appendChild(div);
    });
  }

  foodRender();

  let plusBtn = document.querySelectorAll(".plus");

  let prices = [];
  let totalSum = 0;
  localStorage.setItem('cartPrice', totalSum)

  plusBtn.forEach((e) => {
    e.addEventListener("click", function () {
      const foodName = e.closest('div').previousElementSibling.querySelector('p').innerHTML
      let qty = Number(e.previousElementSibling.innerHTML);
      qty = qty + 1;
      e.previousElementSibling.innerHTML = qty;
      let getPrice = e
        .closest("div")
        .previousElementSibling.querySelector("span").innerHTML;
      prices.push(Number(getPrice));

      total();
      
      let foodId  = foodData.find(e=> e.name == foodName)?.id
      addSelectedFood(foodId, foodName, qty, Number(getPrice))
    });
  });

  function total() {
    totalSum = prices.reduce((accumulator, currentValue) => {
      return accumulator + currentValue;
    }, 0);
    
    localStorage.setItem('cartPrice', totalSum)
    document.querySelector('.grand-total-amt').innerHTML = Number(localStorage.getItem('grandTotal')) + Number(totalSum)

    document.querySelector(".cart-price").innerHTML = `₹ <span>${totalSum}</span>`;
    if (prices.length > 0) {
      document.querySelector(".cart-text").innerHTML =
        `${prices.length} Item Added`;
    } else {
      document.querySelector(".cart-text").innerHTML = ` No items added `;
    }
  }

  let minusBtn = document.querySelectorAll(".minus");

  minusBtn.forEach((e) => {
    e.addEventListener("click", function () {
    const foodName = e.closest('div').previousElementSibling.querySelector('p').innerHTML
    
      let qty = Number(e.nextElementSibling.innerHTML);
      if (qty !== 0) {
        qty -= 1;
        e.nextElementSibling.innerHTML = qty;
      }
      let getPrice = e
        .closest("div")
        .previousElementSibling.querySelector("span").innerHTML;
      const index = prices.indexOf(Number(getPrice));
      if (index !== -1) {
        prices.splice(index, 1);
      }
      total();

        let foodId  = foodData.find(e=> e.name == foodName)?.id
        removeSelectedFood(foodId, foodName, qty, Number(getPrice))
    });
  });
}

let foodArr = []

function addSelectedFood(id, name, qty, price) {
  const hasOwn = foodArr.some(e => e.id === id)
  if (hasOwn) {
    const find = foodArr.find(e => e.id === id)
    find.qty = qty
    find.price = qty * price
  }else {
    foodArr.push({id: id, name: name, qty: qty, price: price})
  }
  

  let selectedFood = document.querySelector('.food-items')
  document.querySelector('.selected-food-items h4').style = 'display: block'

  selectedFood.innerHTML = ""
  foodArr.map(e => {
   selectedFood.innerHTML  += `
   <div>
   <p>${e.name}( x ${e.qty})</p>
   <span>${e.price}</span>
   </div>
    `
  })

}

function removeSelectedFood(id, name, qty, price) {
  if (qty > 0) {
    const hasOwn = foodArr.some(e => e.id === id)
    if (hasOwn) {
      const find = foodArr.find(e => e.id === id)
    find.qty = qty
    find.price = qty * price
  }else {
    foodArr.push({id: id, name: name, qty: qty, price: price})
  } 
}else {
  const index = foodArr.findIndex(e => e.id === id)
  if (index !== -1) {
    foodArr.splice(index, 1)
  }
}

  let selectedFood = document.querySelector('.food-items')
  document.querySelector('.selected-food-items h4').style = 'display: block'

  selectedFood.innerHTML = ""
  foodArr.map(e => {
    selectedFood.innerHTML  += `
    <div>
    <p>${e.name}( x ${e.qty})</p>
    <span>${e.price}</span>
    </div>
    `
  })
  
}

let continueBtn = document.querySelector('.continue-btn')


continueBtn.addEventListener('click', function () {
  window.location.href = "/ticket.html";
})