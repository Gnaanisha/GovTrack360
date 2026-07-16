document.getElementById("registerForm").addEventListener("submit", registerUser);

function registerUser(e) {

    e.preventDefault();

    let user = {

        name: document.getElementById("name").value.trim(),

        age: parseInt(document.getElementById("age").value),

        email: document.getElementById("email").value.trim(),

        password: document.getElementById("password").value,

        qualification: document.getElementById("qualification").value,

        department: document.getElementById("department").value.trim(),

        skills: document.getElementById("skills").value.trim(),

        interestedCategory: document.getElementById("interestedExamCategory").value

    };

    fetch(BASE_URL + "/user/register", {

        method: "POST",

        headers: {

            "Content-Type": "application/json"

        },

        body: JSON.stringify(user)

    })

    .then(async response => {

        let result = await response.text();

        if(response.ok){

            alert("Registration Successful");

            window.location.href = "login.html";

        }else{

            alert(result);

        }

    })

    .catch(error => {

        console.log(error);

        alert("Server Connection Failed");

    });

}