let hour = new Date().getHours();

if (hour < 12) {
    document.getElementById("greeting").innerHTML = "Buenos Dias!";
} else {
    document.getElementById("greeting").innerHTML = "Buenas Tardes!";
}