let user = JSON.parse(localStorage.getItem("user"));

if(user == null){

    alert("Please Login");

    window.location.href="login.html";

}

document.querySelectorAll(".tab-btn").forEach(button=>{

    button.addEventListener("click",function(){

        document.querySelectorAll(".tab-btn").forEach(btn=>btn.classList.remove("active"));

        this.classList.add("active");

        if(this.dataset.tab=="eligible"){

            document.getElementById("eligibleTab").classList.remove("hidden");

            document.getElementById("notEligibleTab").classList.add("hidden");

        }

        else{

            document.getElementById("eligibleTab").classList.add("hidden");

            document.getElementById("notEligibleTab").classList.remove("hidden");

        }

    });

});

document.getElementById("runCheckBtn").addEventListener("click",runEligibilityCheck);

function runEligibilityCheck(){

    fetch(BASE_URL+"/eligibility/"+user.id)

    .then(response=>response.json())

    .then(data=>{

        displayEligibleExams(data);

    })

    .catch(error=>{

        alert("Unable to Load Exams");

    });

}

function displayEligibleExams(exams){

    let output="";

    for(let i=0;i<exams.length;i++){

        output+=`
        <div class="card">

            <h3>${exams[i].examName}</h3>

            <p>${exams[i].organization}</p>

            <a href="exam-details.html?id=${exams[i].id}" class="btn btn-primary">
            View Details
            </a>

        </div>
        `;

    }

    document.getElementById("eligibleList").innerHTML=output;

}