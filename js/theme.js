// =========================================
// ELEMENTOS DEL HTML
// =========================================

const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");


// =========================================
// OBTENER TEMA GUARDADO
// =========================================

const savedTheme = localStorage.getItem("theme");


// =========================================
// DETERMINAR TEMA INICIAL
// =========================================

if (savedTheme === "light" || savedTheme === "dark") {

  // Si el usuario ya ha elegido un tema anteriormente,
  // utilizamos esa elección.
  document.documentElement.setAttribute("data-theme", savedTheme);

} else {

  // Si nunca ha elegido un tema,
  // comprobamos la configuración del sistema.
  const systemPrefersDark = window.matchMedia(
    "(prefers-color-scheme: dark)"
  ).matches;

  const initialTheme = systemPrefersDark ? "dark" : "light";

  document.documentElement.setAttribute(
    "data-theme",
    initialTheme
  );
}


// =========================================
// ACTUALIZAR ICONO
// =========================================

updateThemeIcon();


// =========================================
// CAMBIAR TEMA AL PULSAR EL BOTÓN
// =========================================

themeToggle.addEventListener("click", () => {

  const currentTheme =
    document.documentElement.getAttribute("data-theme");

  const newTheme =
    currentTheme === "dark" ? "light" : "dark";


  // Aplicar nuevo tema
  document.documentElement.setAttribute(
    "data-theme",
    newTheme
  );


  // Guardar preferencia
  localStorage.setItem(
    "theme",
    newTheme
  );


  // Actualizar icono y descripción
  updateThemeIcon();
});


// =========================================
// FUNCIÓN PARA ACTUALIZAR EL ICONO
// =========================================

function updateThemeIcon() {

  const currentTheme =
    document.documentElement.getAttribute("data-theme");


  if (currentTheme === "dark") {

    // Estamos en modo oscuro.
    // Mostramos el sol porque permite cambiar a modo claro.
    themeIcon.src = "./icons/sun_icon.png";
    themeIcon.alt = "Cambiar a modo claro";

    themeToggle.setAttribute(
      "aria-label",
      "Cambiar a modo claro"
    );

    themeToggle.setAttribute(
      "title",
      "Cambiar a modo claro"
    );

  } else {

    // Estamos en modo claro.
    // Mostramos la luna porque permite cambiar a modo oscuro.
    themeIcon.src = "./icons/moon_icon.png";
    themeIcon.alt = "Cambiar a modo oscuro";

    themeToggle.setAttribute(
      "aria-label",
      "Cambiar a modo oscuro"
    );

    themeToggle.setAttribute(
      "title",
      "Cambiar a modo oscuro"
    );
  }
}