const btnNo = document.getElementById("no");
const btnSi = document.getElementById("si");
const heartsContainer = document.getElementById("floating-hearts");

const pantallaFinal = document.getElementById("pantalla-final");
const mensajeFinal = document.getElementById("mensaje-final");

// Corazones flotantes
function crearCorazones() {
  const emojis = ["💖","💗","💓","💕","💞"];
  for (let i = 0; i < 15; i++) {
    const h = document.createElement("div");
    h.className = "floating-heart";
    h.textContent = emojis[Math.floor(Math.random()*emojis.length)];
    h.style.left = Math.random()*100 + "vw";
    h.style.fontSize = Math.random()*20 + 15 + "px";
    h.style.animationDelay = Math.random()*5 + "s";
    heartsContainer.appendChild(h);
  }
}

// Botón No huye
function moverNo() {
  const x = Math.random() * (window.innerWidth - btnNo.offsetWidth);
  const y = Math.random() * (window.innerHeight - btnNo.offsetHeight);
  btnNo.style.position = "fixed";
  btnNo.style.left = x + "px";
  btnNo.style.top = y + "px";
  if (navigator.vibrate) navigator.vibrate(40);
}

// Acción Sí → cambiar de pantalla
function aceptar() {
  document.querySelector(".card").style.display = "none";
  pantallaFinal.style.display = "flex";
  mensajeFinal.textContent = "Lo sabia eres homosexual vroo 🗣️🔥";
}

// Init
document.addEventListener("DOMContentLoaded", () => {
  crearCorazones();

  btnNo.addEventListener("mouseover", moverNo);
  btnNo.addEventListener("touchstart", e => {
    e.preventDefault();
    moverNo();
  });

  btnSi.addEventListener("click", aceptar);
});
