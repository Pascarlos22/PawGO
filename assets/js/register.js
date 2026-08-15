const registerForm = document.getElementById("register-form");

registerForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();

  const email = document.getElementById("email").value.trim();

  const password = document.getElementById("password").value;

  const confirmPassword = document.getElementById("confirm-password").value;

  const selectedRole = document.querySelector('input[name="role"]:checked');

  // Verificar rol

  if (!selectedRole) {
    alert("Seleccioná cómo vas a usar PawGo.");

    return;
  }

  // Verificar contraseñas

  if (password !== confirmPassword) {
    alert("Las contraseñas no coinciden.");

    return;
  }

  // Verificar si ya existe un usuario

  const existingUser = localStorage.getItem("pawgoUser");

  if (existingUser) {
    const user = JSON.parse(existingUser);

    if (user.email === email) {
      alert("Ya existe una cuenta con ese correo.");

      return;
    }
  }

  // Crear usuario

  const newUser = {
    name: name,

    email: email,

    password: password,

    role: selectedRole.value,
  };

  // Guardar usuario

  localStorage.setItem("pawgoUser", JSON.stringify(newUser));

  // Mostrar confirmación

  alert("¡Cuenta creada correctamente!");

  // Ir al login

  window.location.href = "login.html";
});
