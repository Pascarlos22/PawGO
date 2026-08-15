const userData = localStorage.getItem("pawgoUser");
const isLoggedIn = localStorage.getItem("pawgoLoggedIn");

if (!userData || isLoggedIn !== "true") {
  window.location.href = "login.html";
}

const user = JSON.parse(userData);

if (user.role !== "walker") {
  window.location.href = "dashboard.html";
}

const professionalKey = `pawgoWalkerProfile_${user.email}`;
const professionalProfile =
  JSON.parse(localStorage.getItem(professionalKey)) || {};
const professionalForm = document.getElementById("professional-form");

document.getElementById("walker-welcome").textContent = `¡Hola, ${user.name}!`;
document.getElementById("walker-bio").value = professionalProfile.bio || "";
document.getElementById("walker-location").value =
  professionalProfile.location || "";
document.getElementById("walker-experience").value =
  professionalProfile.experience || "";
document.getElementById("walker-service").value =
  professionalProfile.service || "Paseos";
document.getElementById("walker-price").value = professionalProfile.price || "";

const availabilityInputs = document.querySelectorAll(
  'input[name="availability"]',
);
availabilityInputs.forEach(function (input) {
  input.checked = (professionalProfile.availability || []).includes(
    input.value,
  );
});

function updateAvailabilityStatus(days) {
  document.getElementById("availability-status").textContent = days.length
    ? `${days.length} días`
    : "Sin definir";
}

updateAvailabilityStatus(professionalProfile.availability || []);

professionalForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const availability = Array.from(availabilityInputs)
    .filter(function (input) {
      return input.checked;
    })
    .map(function (input) {
      return input.value;
    });

  const profile = {
    bio: document.getElementById("walker-bio").value.trim(),
    location: document.getElementById("walker-location").value.trim(),
    experience: document.getElementById("walker-experience").value,
    service: document.getElementById("walker-service").value,
    price: document.getElementById("walker-price").value,
    availability: availability,
  };

  localStorage.setItem(professionalKey, JSON.stringify(profile));
  updateAvailabilityStatus(availability);
  document.getElementById("professional-message").textContent =
    "Tu perfil profesional se guardó correctamente.";
});

document.getElementById("logout-btn").addEventListener("click", function () {
  localStorage.removeItem("pawgoLoggedIn");
  window.location.href = "login.html";
});
