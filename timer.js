function hideDiv(divId) {
    document.getElementById(divId).style.display = "none";
}

function showDiv(divId) {
    document.getElementById(divId).style.display = "block";
}

hideDiv("timer-container");



let expired; 

function startCountdown() {
    hideDiv("input-container");
    showDiv("timer-container");
    let userDate = document.getElementById("userDate").value;

  
    if (!userDate) {
        alert("Please enter a valid date");
        return;
    }

    let openingDay = new Date(userDate).getTime();

   
    if (isNaN(openingDay)) {
        alert("Invalid date format");
        return;
    }

    if (expired) {
        clearInterval(expired);
    }

    expired = setInterval(function () {
        let currentDate = new Date().getTime();
        let difference = openingDay - currentDate;

        if (difference <= 0) {
            clearInterval(expired);
            document.getElementById("days").innerHTML = 0;
            document.getElementById("hours").innerHTML = 0;
            document.getElementById("minutes").innerHTML = 0;
            document.getElementById("seconds").innerHTML = 0;
            alert("Countdown is done!");
            return;
        }

        let day = Math.floor(difference / (1000 * 60 * 60 * 24));
        let hour = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        let minute = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        let second = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById("days").innerHTML = day;
        document.getElementById("hours").innerHTML = hour;
        document.getElementById("minutes").innerHTML = minute;
        document.getElementById("seconds").innerHTML = second;
    }, 1000);
}
