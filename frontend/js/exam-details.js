let user = JSON.parse(localStorage.getItem("user"));

if(user==null){

    alert("Please Login");

    window.location.href="login.html";

}

window.onload=function(){

    loadExams();

}

function loadExams(){

    fetch(BASE_URL+"/exam/all")

    .then(response=>response.json())

    .then(data=>{

        displayExams(data);

    })

    .catch(error=>{

        alert("Unable to Load Exams");

    });

}

function displayExams(exams){

    let output="";

    for(let i=0;i<exams.length;i++){

        output+=`

        <div class="card">

            <h3>${exams[i].examName}</h3>

            <p>${exams[i].organization}</p>

            <button class="btn btn-primary"
            onclick="viewExam(${exams[i].id})">

            View Full Details

            </button>

        </div>

        `;

    }

    document.getElementById("examList").innerHTML=output;

}

function viewExam(id){

    fetch(BASE_URL+"/exam/"+id)

    .then(response=>response.json())

    .then(data=>{

        document.getElementById("detailPanel").classList.remove("hidden");

        document.getElementById("detailPanel").innerHTML=`

        <h2>${data.examName}</h2>

        <p><b>Organization :</b> ${data.organization}</p>

        <p><b>Category :</b> ${data.category}</p>

        <p><b>Qualification :</b> ${data.eligibilityQualification}</p>

        <p><b>Department :</b> ${data.eligibleDepartments}</p>

        <p><b>Age :</b> ${data.minAge} - ${data.maxAge}</p>

        <p><b>Syllabus :</b> ${data.syllabus}</p>

        <button class="btn btn-primary"

        onclick="trackApplication(${data.id})">

        Track Application

        </button>

        `;

    });

}

function trackApplication(id){

    alert("Application Tracking Started");

}