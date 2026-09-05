let tableBody = document.querySelectorAll('.seats tbody')
  
let seatNum = null
tableBody.forEach(e => {
  e.addEventListener('click', function (event) {
    let cell = event.target.closest('td')
    let tr = cell.parentElement
    let firstEle = tr.firstElementChild
     seatNum = firstEle.textContent + cell.textContent
    console.log(seatNum);
    
  })
})

if (seatNum) {
  console.log(seatNum);
  
}
