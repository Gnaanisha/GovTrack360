document.getElementById("loginForm").addEventListener("submit", loginUser);

function loginUser(e){

    e.preventDefault();

    let user = {

        email: document.getElementById("email").value,

        password: document.getElementById("password").value

    };

    fetch(BASE_URL + "/user/login", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(user)

    })
    .then(response => response.json())
    .then(data => {
        console.log("LOGIN RESPONSE:", data);
        localStorage.setItem("user", JSON.stringify(data));
        alert("Login Successful");
        window.location.href = "dashboard.html";
    })
    .catch(error => {

        alert("Invalid Email or Password");
        console.log(error);

    });

}