document.addEventListener("DOMContentLoaded", () => {
    const startBtn = document.getElementById("start-btn");
    const envelope = document.getElementById("envelope");
    const music = document.getElementById("bg-music");

    let musicEnabled = false;

    // Paso 1: el usuario permite sonido
    startBtn.addEventListener("click", () => {
        music.play()
            .then(() => {
                music.pause(); // Lo pausamos de inmediato, solo habilita el permiso
                musicEnabled = true;
                startBtn.style.display = "none";
            })
            .catch(() => {
                alert("Debes interactuar con el sitio para activar la música 🎵");
            });
    });

    // Paso 2: animación de carta (Hover IN)
    envelope.addEventListener("mouseenter", () => {
        envelope.classList.add("open");

        if (musicEnabled) {
            music.currentTime = 0;
            music.play();
        }
    });

    // Paso 3: animación de carta (Hover OUT)
    envelope.addEventListener("mouseleave", () => {
        envelope.classList.remove("open");

        if (musicEnabled) {
            music.pause();
        }
    });
});