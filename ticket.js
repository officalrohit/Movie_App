let seats = JSON.parse(localStorage.getItem("seatArr"));
let selectedMovieData = JSON.parse(localStorage.getItem("card"));
let seatType = localStorage.getItem("selectedSeatType");
let container = document.querySelector(".container");
let subTotal = Number(localStorage.getItem("subTotal"));
let cartTotal = Number(localStorage.getItem('cartPrice'))


let convFee = (subTotal * 15) / 100;
let convFeeTax = (Number(convFee) * 18) / 100;
let taxableVal = subTotal - subTotal * 18 / 118
let day = new Date().toLocaleDateString('en-US', { weekday: 'short' })

seats.forEach((e) => {
  let ticketId = Math.floor(Math.random() * 10000 + 1);
  let tick = document.createElement('div')
  tick.innerHTML = `
  <div class="ticket">
        <!-- LEFT YELLOW SECTION -->
        <div class="ticket-left">

            <div class="ticket-id">
                ${e + ticketId}
            </div>

            <div class="movie-name">
               ${selectedMovieData.title} (${selectedMovieData.language})
            </div>

            <div class="ticket-type">
                ${localStorage.getItem('selectedTheater')} (TicketId:${e + ticketId})
            </div>


            <div class="ticket-details">

                <div class="price-box">

                    <div>
                        <span>Admin</span>
                        <b>₹${(taxableVal).toFixed(2)}</b>
                    </div>

                    <div>
                        <span>TMC</span>
                        <b>₹${convFee}</b>
                    </div>
                      <div>
                        <span>Food & BEVERAGES</span>
                        <b>₹${cartTotal}</b>
                    </div>
                    
                    <div>
                        <span>CGST @9%</span>
                        <b>₹${(((taxableVal + convFee) * 9) / 100).toFixed(2)}</b>
                    </div>

                    <div>
                        <span>SGST @9%</span>
                        <b>₹${(((taxableVal + convFee) * 9) / 100).toFixed(2)}</b>
                    </div>
                    <div class="amount-paid">
                        <span>AMOUNT PAID</span>
                        <b>₹${(subTotal + convFee + convFeeTax + cartTotal).toFixed(2)}</b>
                    </div>

                </div>


                <div class="payment-box">

                    <div>${localStorage.getItem('selectedDate')} ${new Date().getFullYear()}</div>

                    <div class="payment-method">
                        Credit Card
                    </div>

                    <div>
                        GSTInv. No:
                    </div>

                    <div>
                        5257DC264811
                    </div>

                </div>

            </div>


            <div class="customer-details">

                <p>
                    Guest Name :
                </p>

                <p>
                    GSTN : 33AACCP4526D1ZX
                </p>

                <p>
                    CIN : L74899TN1995PLC37971
                    &nbsp; Receipt No:
                </p>

                <p>
                    HSN Code (Ticket) : 999512
                </p>

                <p>
                    RCM : No
                    &nbsp;&nbsp;
                    Place of supply : Tamilnadu
                </p>

            </div>

        </div>


        <!-- PERFORATION -->
        <div class="perforation">

            <span></span>
            <span></span>
            <span></span>
            <span></span>

        </div>


        <!-- RIGHT WHITE SECTION -->
        <div class="ticket-right">

            <div class="audi">
                AUDI 8 KITES
            </div>

            <div class="ticket-line"></div>

            <div class="seat-info">

                <div>
                    <small>CLASS</small>
                    <strong>${seatType}</strong>
                </div>

                <div>
                    <small>SEAT</small>
                    <strong>${e}</strong>
                </div>

            </div>

            <div class="ticket-date">
                ${day} ${localStorage.getItem('selectedDate')} ${new Date().getFullYear()}
            </div>

            <div class="show-time">
                ${localStorage.getItem('selectTime')}
            </div>

            <div class="ticket-line"></div>

            <div class="qr-code">
                <img src='https://api.qrserver.com/v1/create-qr-code/?size=100x100&data=${selectedMovieData.title}-${e}'
                    alt="QR Code"
                >
            </div>

        </div>

    </div>
  `;
  container.appendChild(tick)
});
