const input = document.getElementById("locationInput");
const btn = document.getElementById("searchBtn");
const animationBox = document.getElementById("animation");
const map = document.getElementById("map");
const locationName = document.getElementById("locationName");

let anim = null;

const loadingURL = "https://assets2.lottiefiles.com/packages/lf20_usmfx6bp.json";
const errorURL = "https://assets9.lottiefiles.com/packages/lf20_j1adxtyb.json";
const successURL = "https://assets3.lottiefiles.com/packages/lf20_jbrw3hcz.json";

function playLottie(url, loop = true) {
    if (anim) anim.destroy();
    animationBox.innerHTML = "";

    anim = lottie.loadAnimation({
        container: animationBox,
        renderer: "svg",
        loop: loop,
        autoplay: true,
        path: url
    });
}

btn.addEventListener("click", () => {
    const value = input.value.trim();
    map.style.display = "none";
    if (!value) {
        playLottie(errorURL);
        return;
    }
    playLottie(loadingURL);
    setTimeout(() => {
        playLottie(successURL, false);
        setTimeout(() => {
            if (anim) anim.destroy();
            animationBox.innerHTML = "";

            locationName.textContent = value;
            map.style.display = "block";
        }, 2000);

    }, 3000);
});