document.getElementById("formulario").addEventListener("submit", function(event) {
    event.preventDefault(); // 🔥 SIEMPRE frenamos el envío por default

    const nombre = document.getElementById("nombre").value.trim();
    const apellido = document.getElementById("apellido").value.trim();
    const email = document.getElementById("email").value.trim();
    const mensaje = document.getElementById("mensaje").value.trim();

    if (nombre === "" || apellido === "" || email === "" || mensaje === "") {
        alert("Por favor, complete todos los campos.");
        return;
    }

    // Envío a Formspree con fetch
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
    .then(response => {
        if (response.ok) {
            alert("Mensaje enviado correctamente 💌");
            document.getElementById("formulario").reset();
        } else {
            alert("Hubo un error al enviar el mensaje.");
        }
    })
    .catch(error => {
        alert("Error de conexión.");
    });
});