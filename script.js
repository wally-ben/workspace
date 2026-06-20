const meow = new Audio("meow.mp3");

document.getElementById("meow").addEventListener("click", () => {
    meow.currentTime = 0;
    meow.play();
});