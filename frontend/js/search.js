const buses=[

{

id:1,

name:"KPN Travels",

from:"Chennai",

to:"Coimbatore",

time:"08:00 AM",

fare:750

},

{

id:2,

name:"SRM Travels",

from:"Chennai",

to:"Madurai",

time:"09:00 AM",

fare:650

},

{

id:3,

name:"Orange Travels",

from:"Chennai",

to:"Trichy",

time:"10:00 AM",

fare:550

},

{

id:4,

name:"Parveen Travels",

from:"Coimbatore",

to:"Salem",

time:"11:00 AM",

fare:450

}

];

document
.getElementById("searchBtn")
.addEventListener("click",searchBus);

function searchBus(){

const from=document.getElementById("from").value.trim().toLowerCase();

const to=document.getElementById("to").value.trim().toLowerCase();

const result=document.getElementById("result");

result.innerHTML="";

const filtered=buses.filter(bus=>

bus.from.toLowerCase().includes(from)

&&

bus.to.toLowerCase().includes(to)

);

if(filtered.length===0){

result.innerHTML="<h2>No Bus Found</h2>";

return;

}

filtered.forEach(bus=>{

result.innerHTML+=`

<div class="bus-card">

<h2>${bus.name}</h2>

<p><strong>From:</strong> ${bus.from}</p>

<p><strong>To:</strong> ${bus.to}</p>

<p><strong>Departure:</strong> ${bus.time}</p>

<p><strong>Fare:</strong> ₹${bus.fare}</p>

<a href="booking.html">
<button>Book Now</button>
</a>

</div>

`;

});

}