const userData = localStorage.getItem("pawgoUser");
const isLoggedIn = localStorage.getItem("pawgoLoggedIn");

// ===========================
// VERIFICAR SESIÓN
// ===========================

if (!userData || isLoggedIn !== "true") {
  window.location.href = "login.html";
}

const user = JSON.parse(userData);

// ===========================
// DATOS DEL PERFIL
// ===========================

const profileName = document.getElementById("profile-name");
const profileRole = document.getElementById("profile-role");

const profileFullName = document.getElementById("profile-full-name");
const profileEmail = document.getElementById("profile-email");
const profileAccountType = document.getElementById("profile-account-type");

profileName.textContent = user.name;
profileFullName.textContent = user.name;
profileEmail.textContent = user.email;

if (user.role === "owner") {
  profileRole.textContent = "Dueño de mascota";
  profileAccountType.textContent = "Dueño de mascota";
} else {
  profileRole.textContent = "Paseador / cuidador";
  profileAccountType.textContent = "Paseador / cuidador";
}

// ===========================
// CERRAR SESIÓN
// ===========================

const logoutButton = document.getElementById("logout-btn");

logoutButton.addEventListener("click", function () {
  localStorage.removeItem("pawgoLoggedIn");

  window.location.href = "login.html";
});

// ===========================
// MASCOTAS
// ===========================

const addPetButton = document.getElementById("add-pet-btn");
const petsContainer = document.getElementById("pets-container");

const petsKey = `pawgoPets_${user.email}`;

let pets = JSON.parse(localStorage.getItem(petsKey)) || [];

// ===========================
// MOSTRAR MASCOTAS
// ===========================

function renderPets() {
  petsContainer.innerHTML = "";

  if (pets.length === 0) {
    petsContainer.innerHTML = `
            <div class="empty-pets">

                <span>🐶</span>

                <h3>
                    Todavía no agregaste mascotas
                </h3>

                <p>
                    Agregá tu primera mascota para empezar a usar PawGo.
                </p>

            </div>
        `;

    return;
  }

  pets.forEach(function (pet, index) {
    const petCard = document.createElement("article");

    petCard.classList.add("pet-card");

    petCard.innerHTML = `

            <div class="pet-icon">
                🐶
            </div>

            <div class="pet-info">

                <h3>
                    ${pet.name}
                </h3>

                <p>
                    ${pet.age} años · ${pet.breed || "Raza no especificada"} · ${pet.size}
                </p>

                <p class="pet-description">
                    ${pet.description || "Sin descripción."}
                </p>

            </div>

            <div class="pet-actions">

                <button
                    class="edit-pet"
                    data-index="${index}">

                    Editar

                </button>

                <button
                    class="delete-pet"
                    data-index="${index}">

                    Eliminar

                </button>

            </div>
        `;

    petsContainer.appendChild(petCard);
  });
}

// ===========================
// CREAR FORMULARIO
// ===========================

function showPetForm(index = null) {
  if (document.getElementById("pet-form")) {
    return;
  }

  const editing = index !== null;

  const pet = editing ? pets[index] : null;

  const form = document.createElement("form");

  form.id = "pet-form";

  form.innerHTML = `

        <h3>
            ${editing ? "Editar mascota" : "Agregar mascota"}
        </h3>


        <div class="pet-form-group">

            <label for="pet-name">
                Nombre
            </label>

            <input
                type="text"
                id="pet-name"
                placeholder="Ej: Pampa"
                value="${editing ? pet.name : ""}"
                required>

        </div>


        <div class="pet-form-group">

            <label for="pet-age">
                Edad
            </label>

            <input
                type="number"
                id="pet-age"
                min="0"
                placeholder="Ej: 5"
                value="${editing ? pet.age : ""}"
                required>

        </div>

        <div class="pet-form-group">

            <label for="pet-breed">
            Raza
            </label>

            <input
                type="text"
                id="pet-breed"
                placeholder="Ej: Labrador, mestizo..."
                value="${editing ? pet.breed || "" : ""}"
                required>

        </div>


        <div class="pet-form-group">

            <label for="pet-size">
                Tamaño
            </label>

            <select
                id="pet-size"
                required>

                <option value="">
                    Seleccioná un tamaño
                </option>

                <option
                    value="Pequeño"
                    ${editing && pet.size === "Pequeño" ? "selected" : ""}>

                    Pequeño

                </option>

                <option
                    value="Mediano"
                    ${editing && pet.size === "Mediano" ? "selected" : ""}>

                    Mediano

                </option>

                <option
                    value="Grande"
                    ${editing && pet.size === "Grande" ? "selected" : ""}>

                    Grande

                </option>

            </select>

        </div>


        <div class="pet-form-group">

            <label for="pet-description">
                Descripción / comentarios
            </label>

            <textarea
                id="pet-description"
                rows="4"
                placeholder="Contanos un poco sobre tu mascota...">${editing ? pet.description || "" : ""}</textarea>

        </div>


        <div class="pet-form-actions">

            <button
                type="submit"
                class="btn btn-primary">

                ${editing ? "Guardar cambios" : "Guardar mascota"}

            </button>


            <button
                type="button"
                id="cancel-pet"
                class="btn btn-secondary">

                Cancelar

            </button>

        </div>

    `;

  petsContainer.prepend(form);

  // ===========================
  // CANCELAR
  // ===========================

  document.getElementById("cancel-pet").addEventListener("click", function () {
    form.remove();
  });

  // ===========================
  // GUARDAR
  // ===========================

  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const petName = document.getElementById("pet-name").value.trim();

    const petAge = document.getElementById("pet-age").value;

    const petSize = document.getElementById("pet-size").value;

    const petDescription = document
      .getElementById("pet-description")
      .value.trim();

    const petBreed = document.getElementById("pet-breed").value.trim();

    const petData = {
      name: petName,

      age: petAge,

      breed: petBreed,

      size: petSize,

      description: petDescription,
    };

    if (editing) {
      pets[index] = petData;
    } else {
      pets.push(petData);
    }

    localStorage.setItem(petsKey, JSON.stringify(pets));

    renderPets();
  });
}

// ===========================
// AGREGAR MASCOTA
// ===========================

addPetButton.addEventListener("click", function () {
  showPetForm();
});

// ===========================
// EDITAR / ELIMINAR
// ===========================

petsContainer.addEventListener("click", function (event) {
  const index = event.target.dataset.index;

  if (event.target.classList.contains("edit-pet")) {
    showPetForm(Number(index));
  }

  if (event.target.classList.contains("delete-pet")) {
    pets.splice(Number(index), 1);

    localStorage.setItem(petsKey, JSON.stringify(pets));

    renderPets();
  }
});

// ===========================
// CARGAR MASCOTAS
// ===========================

renderPets();
