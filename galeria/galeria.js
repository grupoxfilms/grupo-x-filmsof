document.addEventListener("DOMContentLoaded", function () {
  const imagenes = document.querySelectorAll(".galeria-img");
  const imagenModal = document.getElementById("imagenAmpliada");

  imagenes.forEach((img) => {
    img.addEventListener("click", function () {
      imagenModal.src = this.src;
      imagenModal.alt = this.alt;
    });
  });
});