let user = JSON.parse(localStorage.getItem("user"));

if(user==null){

    alert("Please Login");

    window.location.href="login.html";

}

window.onload=function(){

    loadSummary();

    loadProgress();

}

document.getElementById("progressForm").addEventListener("submit",saveProgress);

function saveProgress(e){

    e.preventDefault();

    let progress={

        userId:user.id,

        subject:document.getElementById("subject").value,

        topic:document.getElementById("topic").value,

        status:document.getElementById("status").value,

        progressPercentage:document.getElementById("progressPercentage").value

    };

    fetch(BASE_URL+"/progress",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(progress)

    })

    .then(response=>response.json())

    .then(data=>{

        alert("Progress Saved");

        loadSummary();

        loadProgress();

    })

    .catch(error=>{

        alert("Failed");

    });

}

function loadSummary(){

    fetch(BASE_URL+"/progress/summary/"+user.id)

    .then(response=>response.json())

    .then(data=>{

        document.getElementById("overallPct").innerHTML=data.overallProgressPercentage+"%";

        document.getElementById("overallBar").style.width=data.overallProgressPercentage+"%";

        document.getElementById("overallMeta").innerHTML=data.totalTopicsTracked+" Topics";

    });

}

function loadProgress(){

    fetch(BASE_URL+"/progress/"+user.id)

    .then(response=>response.json())

    .then(data=>{

        let output="";

        for(let i=0;i<data.length;i++){

            output +=

            "<p><b>"+data[i].subject+"</b> - "+data[i].status+

            " ("+data[i].progressPercentage+"%)</p>";

        }

        document.getElementById("allList").innerHTML=output;

    });

}

function deleteProgress(id){

    fetch(BASE_URL+"/progress/"+id,{

        method:"DELETE"

    })

    .then(response=>{

        alert("Deleted");

        loadSummary();

        loadProgress();

    });

}