const users=[

{
id:1,
name:"Sangeeth",
email:"sangeeth@gmail.com",
mobile:"9876543210"
},

{
id:2,
name:"Rahul",
email:"rahul@gmail.com",
mobile:"9876501234"
}

];

const table=document.getElementById("userTable");

users.forEach(user=>{

table.innerHTML+=`

<tr>

<td>${user.id}</td>

<td>${user.name}</td>

<td>${user.email}</td>

<td>${user.mobile}</td>

<td>Active</td>

</tr>

`;

});