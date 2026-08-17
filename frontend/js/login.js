document.getElementById("loginForm").addEventListener("submit", function(e){

    e.preventDefault();

    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

    if(email==="" || password===""){
        alert("Please fill all fields");
        return;
    }

    alert("Login Successful (Backend will be connected later)");

    window.location.href="dashboard.html";

});