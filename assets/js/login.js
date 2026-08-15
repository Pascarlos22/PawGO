const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;

  const storedUser = localStorage.getItem("pawgoUser");

  // Verificamos si existe un usuario registrado
  if (!storedUser) {
    alert("No existe una cuenta registrada con estos datos.");
    return;
  }

  const user = JSON.parse(storedUser);

  // Comprobamos las credenciales
  if (email !== user.email || password !== user.password) {
    alert("El correo o la contraseña son incorrectos.");
    return;
  }

  // Guardamos el estado de sesión
  localStorage.setItem("pawgoLoggedIn", "true");

  alert(`¡Bienvenido a PawGo, ${user.name}!`);

  window.location.href =
    user.role === "walker" ? "walker-dashboard.html" : "dashboard.html";
});
