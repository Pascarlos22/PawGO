const walkers = [
  {
    id: 1,
    name: "Sofía Martínez",
    location: "Mar del Plata",
    rating: 4.9,
    price: 6500,
    service: "Paseos y cuidado",
    experience: 4,
    sizes: ["small", "medium", "large"],
  },
  {
    id: 2,
    name: "Lucas Fernández",
    location: "Mar del Plata",
    rating: 4.8,
    price: 5500,
    service: "Paseos",
    experience: 2,
    sizes: ["medium", "large"],
  },
  {
    id: 3,
    name: "Martina López",
    location: "Mar del Plata",
    rating: 4.9,
    price: 7000,
    service: "Paseos y cuidado",
    experience: 5,
    sizes: ["small", "medium"],
  },
];

const activeUserData = localStorage.getItem("pawgoUser");
const activeSession = localStorage.getItem("pawgoLoggedIn");

if (!activeUserData || activeSession !== "true") {
  window.location.href = "login.html";
}

// ===========================
// OBTENER ID DE LA URL
// ===========================

const params = new URLSearchParams(window.location.search);

const walkerId = Number(params.get("id"));

// ===========================
// BUSCAR PASEADOR
// ===========================

const walker = walkers.find(function (walker) {
  return walker.id === walkerId;
});

// ===========================
// ELEMENTOS DEL DOM
// ===========================

const walkerProfile = document.getElementById("walker-profile");

const walkerName = document.getElementById("walker-name");
const walkerLocation = document.getElementById("walker-location");
const walkerService = document.getElementById("walker-service");
const walkerRating = document.getElementById("walker-rating");
const walkerPrice = document.getElementById("walker-price");
const walkerExperience = document.getElementById("walker-experience");

// ===========================
// MOSTRAR PERFIL
// ===========================

if (!walker) {
  walkerProfile.innerHTML = `
        <h1>Paseador no encontrado</h1>

        <p>
            El perfil que estás buscando no existe.
        </p>

        <a href="dashboard.html">
            Volver al dashboard
        </a>
    `;
} else {
  walkerName.textContent = walker.name;

  walkerLocation.textContent = `📍 ${walker.location}`;

  walkerService.textContent = `Servicio: ${walker.service}`;

  walkerRating.textContent = `⭐ ${walker.rating}`;

  walkerPrice.textContent = `$${walker.price.toLocaleString("es-AR")} por servicio`;

  walkerExperience.textContent = `${walker.experience} años de experiencia`;

  const activeUser = JSON.parse(activeUserData);
  const bookingForm = document.getElementById("booking-form");
  const bookingPet = document.getElementById("booking-pet");
  const bookingMessage = document.getElementById("booking-message");
  const bookingButton = bookingForm.querySelector('button[type="submit"]');
  const pets =
    JSON.parse(localStorage.getItem(`pawgoPets_${activeUser.email}`)) || [];

  document.getElementById("booking-date").min = new Date()
    .toISOString()
    .split("T")[0];
  bookingForm.hidden = false;

  if (pets.length === 0) {
    bookingPet.innerHTML =
      '<option value="">Primero agregá una mascota</option>';
    bookingPet.disabled = true;
    bookingButton.disabled = true;
    bookingMessage.innerHTML =
      'Para reservar, <a href="profile.html">agregá una mascota a tu perfil</a>.';
  } else {
    bookingPet.innerHTML = '<option value="">Seleccioná una mascota</option>';
    pets.forEach(function (pet) {
      const option = document.createElement("option");
      option.value = pet.name;
      option.textContent = `${pet.name} · ${pet.size}`;
      bookingPet.appendChild(option);
    });
  }

  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();
    const bookingsKey = `pawgoBookings_${activeUser.email}`;
    const bookings = JSON.parse(localStorage.getItem(bookingsKey)) || [];

    bookings.push({
      id: Date.now(),
      walkerId: walker.id,
      walkerName: walker.name,
      petName: bookingPet.value,
      date: document.getElementById("booking-date").value,
      time: document.getElementById("booking-time").value,
      notes: document.getElementById("booking-notes").value.trim(),
      status: "Confirmada",
    });

    localStorage.setItem(bookingsKey, JSON.stringify(bookings));
    bookingForm.reset();
    bookingMessage.textContent =
      "¡Reserva confirmada! La vas a ver en tu dashboard.";
  });
}

document.getElementById("logout-btn").addEventListener("click", function () {
  localStorage.removeItem("pawgoLoggedIn");
  window.location.href = "login.html";
});
