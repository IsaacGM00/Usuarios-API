const tablaBody = document.querySelector("#tablaUsuarios tbody");
const btnEditar = document.getElementById("btnEditar");
const formulario = document.getElementById("formulario");
const btnGuardar = document.getElementById("btnGuardar");
let usuarios = [];
let usuarioSeleccionado = null;

// Cargar datos desde la API
fetch("https://jsonplaceholder.typicode.com/users")
  .then(res => res.json())
  .then(data => {
    usuarios = data;
    data.forEach(user => {
      const fila = document.createElement("tr");
      fila.innerHTML = `
        <td><input type="radio" name="usuario" value="${user.id}"></td>
        <td>${user.id}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.phone.substring(0,14)}</td>
      `;
      tablaBody.appendChild(fila);
    });
  });

// Seleccion de usuario
tablaBody.addEventListener("change", e => {
  if (e.target.name === "usuario") {
    usuarioSeleccionado = usuarios.find(u => u.id == e.target.value);
    btnEditar.disabled = false;
  }
});

// Editar usuario
btnEditar.addEventListener("click", () => {
  if (!usuarioSeleccionado) return;
  formulario.style.display = "block";
  document.getElementById("nombre").value = usuarioSeleccionado.name;
  document.getElementById("email").value = usuarioSeleccionado.email;
  document.getElementById("telefono").value = usuarioSeleccionado.phone.substring(0,14).replace(/\D/g,"");
  document.getElementById("calle").value = usuarioSeleccionado.address.street;
  document.getElementById("cp").value = usuarioSeleccionado.address.zipcode.replace(/\D/g,"").substring(0,5);
});

// Validar formulario
formulario.addEventListener("input", () => {
  btnGuardar.disabled = !formulario.checkValidity();
});

// Guardar cambios
btnGuardar.addEventListener("click", e => {
  e.preventDefault();

  // Actualizar objeto seleccionado
  usuarioSeleccionado.name = document.getElementById("nombre").value;
  usuarioSeleccionado.email = document.getElementById("email").value;
  usuarioSeleccionado.phone = document.getElementById("telefono").value;
  usuarioSeleccionado.address.street = document.getElementById("calle").value;
  usuarioSeleccionado.address.zipcode = document.getElementById("cp").value;

  // Actualizar fila en la tabla
  const filas = tablaBody.querySelectorAll("tr");
  filas.forEach(fila => {
    const radio = fila.querySelector("input[type='radio']");
    if (radio.value == usuarioSeleccionado.id) {
      fila.cells[2].textContent = usuarioSeleccionado.name;
      fila.cells[3].textContent = usuarioSeleccionado.email;
      fila.cells[4].textContent = usuarioSeleccionado.phone;
    }
  });

  alert("Información actualizada correctamente");
  formulario.style.display = "none";
  btnEditar.disabled = true;
});