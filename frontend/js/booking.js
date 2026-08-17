document
.getElementById("bookingForm")
.addEventListener("submit",function(e){

e.preventDefault();

alert("Booking Successful!");

window.location.href="mybookings.html";

});