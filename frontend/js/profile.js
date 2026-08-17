let user = {

name:"Sangeeth",

email:"sangeeth@gmail.com",

mobile:"9876543210"

};

document.getElementById("name").value=user.name;
document.getElementById("email").value=user.email;
document.getElementById("mobile").value=user.mobile;

document
.getElementById("profileForm")
.addEventListener("submit",function(e){

e.preventDefault();

user.name=document.getElementById("name").value;
user.email=document.getElementById("email").value;
user.mobile=document.getElementById("mobile").value;

alert("Profile Updated Successfully!");

});