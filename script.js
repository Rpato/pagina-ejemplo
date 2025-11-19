// Código para mostrar/ocultar las definiciones
const botones = document.querySelectorAll(".titulo-def");

botones.forEach(boton => {
  boton.addEventListener("click", () => {
    const contenido = boton.nextElementSibling;

    // Alternar visibilidad
    if (contenido.style.display === "block") {
      contenido.style.display = "none";
    } else {
      contenido.style.display = "block";
    }
  });
});
