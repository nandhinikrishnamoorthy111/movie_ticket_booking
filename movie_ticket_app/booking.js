const seatContainer = document.getElementById("seat-container");
const count = document.getElementById("count");
const total = document.getElementById("total");
const bookBtn = document.getElementById("bookBtn");
const movieTitle = document.getElementById("movie-title");
//seats setup
const ticketPrice = 200;
const rows = 8;
const cols = 10;


//localstorage
let bookedSeats = JSON.parse(localStorage.getItem(movieKey)) || [];
let selectedSeats = [];

// Render the seat grid
function renderSeats() {
  seatContainer.innerHTML = "";
  const rowLabels=["A","B","C","D","E","F","G","H"]
  for (let row = 0; row < rows; row++) {
    for(let col=0;col<cols;col++){
      const seatIndex=row*cols+col //program logic
    const seat = document.createElement("div");
    seat.classList.add("seat-box");
    const seatLabel=`${rowLabels[row]}${col+1}`//UI purpose
    seat.textContent=seatLabel
    if (bookedSeats.includes(seatIndex)) seat.classList.add("booked");
    seat.addEventListener("click", () => selectSeat(seatIndex, seat));
    seatContainer.appendChild(seat);
  }
}
}

// Handle seat selection
function selectSeat(index, seatElement) {
  if (bookedSeats.includes(index)) return;

  if (selectedSeats.includes(index)) {
    selectedSeats = selectedSeats.filter((s) => s !== index);
    seatElement.classList.remove("selected");
  } else {
    selectedSeats.push(index);
    seatElement.classList.add("selected");
  }
  updateSummary();
}

// Update seat count and total amount
 const totalSeats=rows*cols;
function updateSummary() {
  count.textContent = selectedSeats.length;
  total.textContent = selectedSeats.length * ticketPrice;
 
  document.getElementById("bookedCount").textContent=bookedSeats.length;
  document.getElementById("availableCount").textContent=totalSeats-bookedSeats.length
}

// Book selected seats
bookBtn.addEventListener("click", () => {
  if(bookedSeats.length>=totalSeats)
  {
    alert("All seats are aldready booked for this movie")
    return 
  }
  if (selectedSeats.length === 0) {
    alert("Please select at least one seat.");
    return;
  }
  if(bookedSeats.length+selectedSeats.length>totalSeats){
    alert("Not enough seats available!!")
    return 
  }
  bookedSeats = [...bookedSeats, ...selectedSeats];
  localStorage.setItem(movieKey, JSON.stringify(bookedSeats));
  selectedSeats = [];
  renderSeats();
  updateSummary();
  alert("🎟️ Seats booked successfully!");
});

// Initial render
renderSeats();
updateSummary();
