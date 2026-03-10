function animateTitle() {
    let title = document.getElementById("titleText");

    if (title.style.transform === "scale(1.5)") {
        title.style.transform = "scale(1)";
    } else {
        title.style.transform = "scale(1.5)";
    }
}