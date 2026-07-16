let user = JSON.parse(localStorage.getItem("user"));

if(user == null){

    alert("Please Login");

    window.location.href = "login.html";

}

document.getElementById("name").value = user.name;

document.getElementById("age").value = user.age;

document.getElementById("email").value = user.email;

document.getElementById("qualification").value = user.qualification;

document.getElementById("department").value = user.department;

document.getElementById("skills").value = user.skills;

document.getElementById("interestedExamCategory").value = user.interestedExamCategory;

document.getElementById("profileForm").addEventListener("submit", updateProfile);

function updateProfile(e){

    e.preventDefault();

    let updatedUser = {

        id : user.id,

        name : document.getElementById("name").value,

        age : document.getElementById("age").value,

        email : document.getElementById("email").value,

        password : document.getElementById("password").value,

        qualification : document.getElementById("qualification").value,

        department : document.getElementById("department").value,

        skills : document.getElementById("skills").value,

        interestedExamCategory : document.getElementById("interestedExamCategory").value

    };

    fetch(BASE_URL + "/user/update/" + user.id,{

        method:"PUT",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(updatedUser)

    })

    .then(response=>response.json())

    .then(data=>{

        localStorage.setItem("user",JSON.stringify(data));

        alert("Profile Updated Successfully");

    })

    .catch(error=>{

        alert("Update Failed");

    });

}