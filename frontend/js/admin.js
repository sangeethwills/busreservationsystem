let buses = [
{
id:1,
name:"KPN Travels",
from:"Chennai",
to:"Madurai",
time:"08:00",
fare:650,
seats:40
},
{
id:2,
name:"SRM Travels",
from:"Chennai",
to:"Coimbatore",
time:"09:30",
fare:750,
seats:35
}
];

let editIndex = -1;

const table = document.getElementById("busTable");

displayBus();

function displayBus(){

table.innerHTML="";

buses.forEach((bus,index)=>{

table.innerHTML += `

<tr>

<td>${bus.id}</td>

<td>${bus.name}</td>

<td>${bus.from} → ${bus.to}</td>

<td>${bus.time}</td>

<td>₹${bus.fare}</td>

<td>${bus.seats}</td>

<td>

<button onclick="editBus(${index})">

Edit

</button>

<button onclick="deleteBus(${index})">

Delete

</button>

</td>

</tr>

`;

});

}

document.getElementById("busForm").addEventListener("submit",function(e){

e.preventDefault();

const bus={

id:document.getElementById("busId").value || Date.now(),

name:document.getElementById("busName").value,

from:document.getElementById("from").value,

to:document.getElementById("to").value,

time:document.getElementById("time").value,

fare:document.getElementById("fare").value,

seats:document.getElementById("seats").value

};

if(editIndex===-1){

buses.push(bus);

alert("Bus Added Successfully");

}else{

buses[editIndex]=bus;

alert("Bus Updated Successfully");

editIndex=-1;

document.getElementById("saveBtn").innerText="Add Bus";

}

this.reset();

document.getElementById("busId").value="";

displayBus();

});

function editBus(index){

editIndex=index;

const bus=buses[index];

document.getElementById("busId").value=bus.id;
document.getElementById("busName").value=bus.name;
document.getElementById("from").value=bus.from;
document.getElementById("to").value=bus.to;
document.getElementById("time").value=bus.time;
document.getElementById("fare").value=bus.fare;
document.getElementById("seats").value=bus.seats;

document.getElementById("saveBtn").innerText="Update Bus";

window.scrollTo({
top:0,
behavior:"smooth"
});

}

function deleteBus(index){

if(confirm("Delete this bus?")){

buses.splice(index,1);

displayBus();

}

}

document.getElementById("logout").addEventListener("click",function(){

window.location.href="login.html";

});