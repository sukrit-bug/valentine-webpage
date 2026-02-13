/*function moveRandomEl(elm) {
    elm.style.position = "absolute";
    elm.style.top = Math.floor(Math.random() *90 + 5) + "%";
    elm.style.left = Math.floor(Math.random() *90 + 5) + "%";
}

const moveRandom = document.querySelector
("#move-random");

moveRandom.addEventListener("mouseenter",function (e) {
    moveRandomEl(e.target);
});*/

document.addEventListener("DOMContentLoaded", function () {
    const music = document.getElementById("bgMusic");

    if (music) {
        music.volume = 0;

        music.play().catch(() => {
            console.log("Autoplay blocked.");
        });

        let volume = 0;
        const fadeIn = setInterval(() => {
            if (volume < 1) {
                volume += 0.02;
                music.volume = volume;
            } else {
                clearInterval(fadeIn);
            }
        }, 100);
    }
});
