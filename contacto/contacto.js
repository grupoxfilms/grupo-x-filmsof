/* eslint-env browser */

const formulario = document.getElementById("formulario");

if (formulario) {
  formulario.addEventListener("submit", function (event) {
    event.preventDefault();

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (nombre === "" || apellido === "" || email === "" || mensaje === "") {
      alert("Por favor, complete todos los campos.");
      return;
    }

    fetch("https://formspree.io/f/mkoveqeo", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        nombre: nombre,
        apellido: apellido,
        email: email,
        mensaje: mensaje
      })
    })
      .then(function (response) {
        if (response.ok) {
          alert("Mensaje enviado correctamente 💌");
          formulario.reset();
        } else {
          alert("Hubo un error al enviar el mensaje.");
        }
      })
      .catch(function () {
        alert("Error de conexión.");
      });
  });
}