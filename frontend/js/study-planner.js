let user = JSON.parse(localStorage.getItem("user"));

if(user == null){
    alert("Please Login");
    window.location.href="login.html";
}

window.onload=function(){

    loadExamOptions();

    loadPlans();

}

function loadExamOptions(){

    fetch(BASE_URL+"/exam/all")

    .then(response=>response.json())

    .then(data=>{

        let option="";

        for(let i=0;i<data.length;i++){

            option += "<option value='"+data[i].id+"'>"+data[i].examName+"</option>";

        }

        document.getElementById("examId").innerHTML=option;

    });

}

document.getElementById("planForm").addEventListener("submit",generatePlan);

function generatePlan(e){

    e.preventDefault();

    let studyPlan={

        userId:user.id,

        examId:document.getElementById("examId").value,

        availableMonths:document.getElementById("months").value,

        dailyHours:document.getElementById("hours").value

    };

    fetch(BASE_URL+"/studyplan",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(studyPlan)

    })

    .then(response=>response.json())

    .then(data=>{

        alert("Study Plan Generated");

        loadPlans();

    })

    .catch(error=>{

        alert("Failed");

    });

}

function loadPlans(){

    fetch(BASE_URL+"/studyplan/user/"+user.id)

    .then(response=>response.json())

    .then(data=>{

        let output="";

        for(let i=0;i<data.length;i++){

            output +=
            "<p>"+data[i].examName+
            " - "+data[i].availableMonths+
            " Months</p>";

        }

        document.getElementById("planList").innerHTML=output;

    });

}