document.getElementById("registerForm").addEventListener("submit", function(e){

    e.preventDefault();

    let name=document.getElementById("name").value.trim();
    let email=document.getElementById("email").value.trim();
    let mobile=document.getElementById("mobile").value.trim();
    let password=document.getElementById("password").value;
    let confirm=document.getElementById("confirmPassword").value;

    if(name=="" || email=="" || mobile=="" || password=="" || confirm==""){
        alert("Please fill all fields");
        return;
    }

    if(mobile.length!=10 || isNaN(mobile)){
        alert("Enter a valid 10-digit mobile number");
        return;
    }

    if(password!==confirm){
        alert("Passwords do not match");
        return;
    }

    alert("Registration Successful! (Backend will be connected later)");

    window.location.href="login.html";

});