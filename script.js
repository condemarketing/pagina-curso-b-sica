// 1. Seleccionar el botón y el párrafo
let boton = document.getElementById("btnSaludar");
let mensaje = document.getElementById("mensaje");

// 2. Agregar un "escuchador" de clics
boton.addEventListener("click", function() {
  // 3. ¿Qué pasa al hacer clic?
  mensaje.textContent = "¡Hola, a todos! Bienvenidos a mi página de contacto ✨";
  mensaje.style.color = "#fafafa";  // Cambiar color del texto
});
