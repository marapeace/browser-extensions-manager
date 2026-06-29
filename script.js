const container = document.getElementById("extensionsContainer");
const logo = document.querySelector(".logo img");
const allBtn = document.getElementById("allBtn");
const activeBtn = document.getElementById("activeBtn");
const inactiveBtn = document.getElementById("inactiveBtn");
const themeToggle = document.getElementById("themeToggle");

let extensions = [];
let currentFilter = "all";

async function loadExtensions() {
  try {
    const response = await fetch("data.json");

    if (!response.ok) {
      throw new Error("Failed to load extensions.");
    }

    extensions = await response.json();

    displayCurrentFilter();
  } catch (error) {
    container.innerHTML = `
            <div class="error-message">
                <h2>Oops!</h2>
                <p>Unable to load the extensions. Please try again later.</p>
            </div>
        `;

    console.error(error);
  }
}

loadExtensions();

function displayExtensions(data) {
  container.innerHTML = "";
  if (data.length === 0) {
    container.innerHTML = `
        <section class="empty-state">
            <h2>No extensions found</h2>
            <p>There are no extensions to display.</p>
        </section>
    `;
    return;
  }
  data.forEach((extension) => {
    container.innerHTML += `

        <section class="card">
            <section class="card-top">
                <img src="${extension.logo}" alt="${extension.name}">
                <section>
                    <h2>${extension.name}</h2>
                    <p>${extension.description}</p>
                </section>
            </section>

            <section class="card-bottom">
                <button class="remove-btn"
                    onclick="removeExtension('${extension.name}')">
                    Remove
                </button>
                <button
                    class="switch ${extension.isActive ? "active" : ""}"
                    onclick="toggleExtension('${extension.name}')"
                    aria-label="Toggle ${extension.name}">
                </button>

            </section>
        </section>
        `;
  });
}

function setActiveButton(button) {
  allBtn.classList.remove("active");
  activeBtn.classList.remove("active");
  inactiveBtn.classList.remove("active");
  button.classList.add("active");
}

function removeExtension(name) {
  extensions = extensions.filter((extension) => extension.name !== name);
  displayCurrentFilter();
}

function toggleExtension(name) {
  const extension = extensions.find((item) => item.name === name);
  extension.isActive = !extension.isActive;
  displayCurrentFilter();
}

function displayCurrentFilter() {
  if (currentFilter === "all") {
    displayExtensions(extensions);
  } else if (currentFilter === "active") {
    displayExtensions(extensions.filter((extension) => extension.isActive));
  } else {
    displayExtensions(extensions.filter((extension) => !extension.isActive));
  }
}

allBtn.addEventListener("click", () => {
  currentFilter = "all";
  setActiveButton(allBtn);
  displayCurrentFilter();
});
activeBtn.addEventListener("click", () => {
  currentFilter = "active";
  setActiveButton(activeBtn);
  displayCurrentFilter();
});
inactiveBtn.addEventListener("click", () => {
  currentFilter = "inactive";
  setActiveButton(inactiveBtn);
  displayCurrentFilter();
});
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("light");
  const icon = themeToggle.querySelector("img");
  if (document.body.classList.contains("light")) {
    icon.src = "./assets/images/icon-moon.svg";
    icon.alt = "Dark mode";
    logo.src = "./assets/images/logo-light.svg";
  } else {
    icon.src = "./assets/images/icon-sun.svg";
    icon.alt = "Light mode";
    logo.src = "./assets/images/logo.svg";
  }
});
