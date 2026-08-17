const bookings = [

{
ticketId:101,
passenger:"Sangeeth",
bus:"KPN Travels",
from:"Chennai",
to:"Madurai",
seat:"A1",
fare:650
},

{
ticketId:102,
passenger:"Rahul",
bus:"SRM Travels",
from:"Chennai",
to:"Coimbatore",
seat:"B3",
fare:750
}

];

const table=document.getElementById("bookingTable");

displayBookings();

function displayBookings(){

table.innerHTML="";

bookings.forEach((booking,index)=>{

table.innerHTML+=`

<tr>

<td>${booking.ticketId}</td>

<td>${booking.passenger}</td>

<td>${booking.bus}</td>

<td>${booking.from}</td>

<td>${booking.to}</td>

<td>${booking.seat}</td>

<td>₹${booking.fare}</td>

<td>

<button onclick="cancelBooking(${index})">

Cancel

</button>

</td>

</tr>

`;

});

}

function cancelBooking(index){

if(confirm("Cancel this booking?")){

bookings.splice(index,1);

displayBookings();

alert("Booking Cancelled");

}

}