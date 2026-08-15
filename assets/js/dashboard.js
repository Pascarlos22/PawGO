const userData = localStorage.getItem("pawgoUser");
const isLoggedIn = localStorage.getItem("pawgoLoggedIn");

// ===========================
// VERIFICAR SESIÓN
// ===========================

if (!userData || isLoggedIn !== "true") {
  window.location.href = "login.html";
}

if (userData && JSON.parse(userData).role === "walker") {
  window.location.href = "walker-dashboard.html";
}

// ===========================
// PASEADORES
// ===========================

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

// ===========================
// ELEMENTOS DEL DOM
// ===========================

const walkerGrid = document.getElementById("walker-grid");

const searchForm = document.getElementById("search-form");
const searchInput = document.getElementById("search");

// ===========================
// MOSTRAR PASEADORES
// ===========================

function renderWalkers(walkerList) {
  walkerGrid.innerHTML = "";

  if (walkerList.length === 0) {
    walkerGrid.innerHTML = `
            <div class="empty-walkers">

                <span>🐾</span>

                <h3>
                    No encontramos paseadores
                </h3>

                <p>
                    Probá modificando los filtros.
                </p>

            </div>
        `;

    return;
  }

  walkerList.forEach(function (walker) {
    const walkerCard = document.createElement("article");

    walkerCard.classList.add("walker-card");

    walkerCard.innerHTML = `

            <div class="walker-image">
                🦮
            </div>

            <div class="walker-info">

                <h3>
                    ${walker.name}
                </h3>

                <p>
                    📍 ${walker.location}
                </p>

                <p>
                    ${walker.service}
                </p>

                <div class="walker-details">

                    <span>
                        ⭐ ${walker.rating}
                    </span>

                    <strong>
                        $${walker.price.toLocaleString("es-AR")}
                    </strong>

                </div>

                <button
                    class="btn btn-primary view-walker"
                    data-id="${walker.id}">

                    Ver perfil

                </button>

            </div>

        `;

    walkerGrid.appendChild(walkerCard);
  });
}

// ===========================
// FILTRAR PASEADORES
// ===========================

function filterWalkers() {
  const searchText = searchInput.value.trim().toLowerCase();

  const selectedService = "all";

  const selectedSize = "all";

  const filteredWalkers = walkers.filter(function (walker) {
    const matchesSearch =
      walker.name.toLowerCase().includes(searchText) ||
      walker.location.toLowerCase().includes(searchText) ||
      walker.service.toLowerCase().includes(searchText);

    const matchesService =
      selectedService === "all" ||
      (selectedService === "walk" &&
        walker.service.toLowerCase().includes("paseos")) ||
      (selectedService === "care" &&
        walker.service.toLowerCase().includes("cuidado"));

    const matchesSize =
      selectedSize === "all" || walker.sizes.includes(selectedSize);

    return matchesSearch && matchesService && matchesSize;
  });

  renderWalkers(filteredWalkers);
}

// ===========================
// EVENTOS DE FILTROS
// ===========================

searchForm.addEventListener("submit", function (event) {
  event.preventDefault();

  filterWalkers();
});

searchInput.addEventListener("input", function () {
  filterWalkers();
});

// ===========================
// MOSTRAR TODOS AL INICIO
// ===========================

renderWalkers(walkers);

walkerGrid.addEventListener("click", function (event) {
  if (event.target.classList.contains("view-walker")) {
    const walkerId = event.target.dataset.id;

    window.location.href = `walker.html?id=${walkerId}`;
  }
});

// ===========================
// DATOS DEL USUARIO
// ===========================

const user = JSON.parse(userData);

const welcomeMessage = document.getElementById("welcome-message");

welcomeMessage.textContent = `¡Hola, ${user.name}!`;

// ===========================
// RESERVAS
// ===========================

const bookingsList = document.getElementById("bookings-list");
const bookingsKey = `pawgoBookings_${user.email}`;

function renderBookings() {
  const bookings = JSON.parse(localStorage.getItem(bookingsKey)) || [];

  if (bookings.length === 0) {
    bookingsList.innerHTML = `
            <div class="empty-bookings">
                <span>🐾</span>
                <h3>Todavía no tenés reservas</h3>
                <p>Encontrá un paseador y reservá tu primer paseo.</p>
                <a href="#walker-grid" class="btn btn-primary">Buscar paseadores</a>
            </div>`;
    return;
  }

  bookings.sort(function (first, second) {
    return `${first.date}${first.time}`.localeCompare(
      `${second.date}${second.time}`,
    );
  });

  bookingsList.innerHTML = bookings
    .map(function (booking) {
      const formattedDate = new Date(
        `${booking.date}T12:00:00`,
      ).toLocaleDateString("es-AR", {
        weekday: "long",
        day: "numeric",
        month: "long",
      });
      return `
            <article class="booking-card">
                <div class="booking-icon">🐾</div>
                <div>
                    <p class="booking-status">${booking.status}</p>
                    <h3>Paseo con ${booking.walkerName}</h3>
                    <p>${booking.petName} · ${formattedDate} · ${booking.time} hs</p>
                    ${booking.notes ? `<p class="booking-notes">${booking.notes}</p>` : ""}
                </div>
            </article>`;
    })
    .join("");
}

renderBookings();

// ===========================
// CERRAR SESIÓN
// ===========================

const logoutButton = document.getElementById("logout-btn");

logoutButton.addEventListener("click", function () {
  localStorage.removeItem("pawgoLoggedIn");

  window.location.href = "login.html";
});
