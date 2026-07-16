let user = JSON.parse(localStorage.getItem("user"));

console.log("USER OBJECT:", user);

if (user == null) {

    alert("Please Login");

    window.location.href = "login.html";

}

// Name check
if (user.name) {

    document.getElementById("welcomeHeading").innerHTML = "Welcome " + user.name;

} else {

    document.getElementById("welcomeHeading").innerHTML = "Welcome User";

    console.log("Name not found in user object");
}

document.getElementById("statEligible").innerHTML = "0";

document.getElementById("statProgress").innerHTML = "0%";

document.getElementById("statWeak").innerHTML = "0";

document.getElementById("statApps").innerHTML = "0";

document.getElementById("deadlineList").innerHTML = "No Upcoming Deadlines";

document.getElementById("notifList").innerHTML = "No Notifications";