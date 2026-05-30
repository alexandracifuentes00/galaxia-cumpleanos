// =========================
// MODAL
// =========================

const modal = document.getElementById("modal");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const sun = document.getElementById("sun");

// =========================
// MOSTRAR RECUERDOS
// =========================

function showMessage(texto) {

    modalTitle.innerHTML = "⭐ Recuerdo Especial";

    modalText.innerHTML = texto;

    modal.style.display = "block";
}

// =========================
// CARTA DEL ASTRONAUTA
// =========================

function openCard() {

    modalTitle.innerHTML = "💌 Carta para Pablo";

    modalText.innerHTML = `

    Hola Gatito ❤️

    <br><br>

    Quise crear este pequeño universo para ti.

    <br><br>

    Cada estrella representa un recuerdo,
    cada fotografía un momento especial
    y cada latido de este corazón representa
    todo el cariño que siento por ti.

    <br><br>

    Gracias por acompañarme desde el
    05 de Enero de 2025.

    <br><br>

    Hemos pasado momentos hermosos,
    momentos difíciles y muchos desafíos,
    pero siempre encontramos la forma
    de seguir adelante juntos.

    <br><br>

    Feliz cumpleaños 🎂❤️

    <br><br>

    Te Quiero muchísimo.

    <br><br>

    Alexandra 🚀✨

    `;

    modal.style.display = "block";
}

// =========================
// CERRAR MODAL
// =========================

function closeModal() {

    modal.style.display = "none";
}

// =========================
// MENSAJE DEL CORAZÓN
// =========================

sun.addEventListener("click", () => {

    modalTitle.innerHTML = "🎂 Feliz Cumpleaños Pablo ❤️";

    modalText.innerHTML = `

    Hace 2 años comenzamos este viaje espacial.

    <br><br>

    Hemos pasado por tormentas y cielos despejados,
    pero siempre encontramos el camino de regreso
    el uno al otro.

    <br><br>

    Gracias por cada recuerdo,
    cada aprendizaje y cada momento compartido.

    <br><br>

    Hoy celebramos tu cumpleaños,
    pero también celebro la suerte
    de tenerte en mi vida.

    <br><br>

    Te Quiero muchísimo ❤️🚀

    `;

    modal.style.display = "block";
});

// =========================
// CERRAR AL TOCAR FUERA
// =========================

window.addEventListener("click", function (e) {

    if (e.target === modal) {

        closeModal();
    }
});

// =========================
// CONTADOR DE DÍAS
// =========================

function actualizarContador() {

    const inicio = new Date("2025-02-25");

    const hoy = new Date();

    const diferencia = hoy - inicio;

    const dias = Math.floor(
        diferencia / (1000 * 60 * 60 * 24)
    );

    const contador =
        document.getElementById("contador");

    if (contador) {

        contador.innerHTML =
            `❤️ ${dias} días juntos ❤️`;
    }
}

actualizarContador();

setInterval(
    actualizarContador,
    60000
);

// =========================
// MÚSICA
// =========================

function iniciarMusica() {

    const musica =
        document.getElementById("musica");

    musica.play();

    const boton =
        document.getElementById("btnMusica");

    if (boton) {

        boton.style.display = "none";
    }
}

// =========================
// ESTRELLAS FUGACES
// =========================

function crearEstrellaFugaz() {

    const estrella =
        document.createElement("div");

    estrella.classList.add(
        "shooting-star"
    );

    estrella.style.position = "absolute";

    estrella.style.width = "4px";

    estrella.style.height = "4px";

    estrella.style.background = "white";

    estrella.style.borderRadius = "50%";

    estrella.style.boxShadow =
        "0 0 15px white";

    estrella.style.top =
        Math.random() * 300 + "px";

    estrella.style.left =
        window.innerWidth + "px";

    document.body.appendChild(
        estrella
    );

    estrella.animate(
        [
            {
                transform:
                    "translate(0,0)",
                opacity: 1
            },
            {
                transform:
                    "translate(-900px,600px)",
                opacity: 0
            }
        ],
        {
            duration: 2500,
            easing: "linear"
        }
    );

    setTimeout(() => {

        estrella.remove();

    }, 2500);
}

setInterval(
    crearEstrellaFugaz,
    3000
);

// =========================
// EFECTO FLOTAR FOTOS
// =========================

const fotos =
    document.querySelectorAll(".photo");

fotos.forEach((foto, index) => {

    foto.animate(
        [
            {
                transform:
                    "translateY(0px)"
            },
            {
                transform:
                    "translateY(-10px)"
            },
            {
                transform:
                    "translateY(0px)"
            }
        ],
        {
            duration:
                3000 + (index * 400),

            iterations:
                Infinity
        }
    );
});

// =========================
// MENSAJE DE BIENVENIDA
// =========================

setTimeout(() => {

    modalTitle.innerHTML =
        "❤️ Bienvenido Pablo ❤️";

    modalText.innerHTML = `

    Explora nuestra galaxia.

    <br><br>

    Toca las fotos para ver recuerdos.

    <br><br>

    Toca el astronauta para leer una carta.

    <br><br>

    Toca el Sol para tu sorpresa 🎂

    `;

    modal.style.display = "block";

}, 1500);