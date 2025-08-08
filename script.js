document.addEventListener('DOMContentLoaded', () => {
  const toggleThemeButton = document.getElementById('toggleTheme');
  const body = document.body;

  toggleThemeButton.addEventListener('click', () => {
    body.classList.toggle('dark-mode');
    toggleThemeButton.textContent = body.classList.contains('dark-mode') ? 'Modo claro' : 'Modo oscuro';
  });

  const form = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    formStatus.textContent = 'Mensaje enviado. ¡Gracias por contactarnos!';
    form.reset();
  });

  // ScrollReveal
  ScrollReveal().reveal('.formulario-contacto', {
    duration: 1000,
    distance: '50px',
    easing: 'ease-in-out',
    opacity: 0,
    scale: 0.9,
  });
});
// Carrito
let cartCount = 0;
const cartCounter = document.getElementById('cart-count');
const addToCartButtons = document.querySelectorAll('.add-to-cart');

// Verificar si hay botones de añadir al carrito
if (addToCartButtons.length > 0) {
  addToCartButtons.forEach(button => {
    button.addEventListener('click', () => {
      cartCount++;
      if (cartCounter) {
        cartCounter.textContent = cartCount;
      }
      button.textContent = "¡Añadido!";
      setTimeout(() => {
        button.textContent = "Añadir al carrito";
      }, 1500);
    });
  });
}

// Modo oscuro
const toggleBtn = document.getElementById('toggleTheme');

// Verificar si el botón de modo oscuro existe
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const root = document.documentElement;
    const isDarkMode = root.style.getPropertyValue('--bg') === '#111';

    // Alternar entre modo oscuro y claro
    root.style.setProperty('--bg', isDarkMode ? '#fff' : '#111');
    root.style.setProperty('--text', isDarkMode ? '#000' : '#f8f8f8');
    root.style.setProperty('--primary', isDarkMode ? '#333' : '#222');
    toggleBtn.textContent = isDarkMode ? "Modo oscuro" : "Modo claro";
  });
}

// Formulario
const form = document.getElementById('contactForm');
const status = document.getElementById('formStatus');

// Verificar si el formulario existe
if (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const nombre = form.nombre.value.trim();
    const email = form.email.value.trim();
    const mensaje = form.mensaje.value.trim();

    // Validar campos
    if (!nombre || !email || !mensaje) {
      status.textContent = "Por favor completa todos los campos.";
      status.style.color = "red";
      return;
    }

    // Simulación de envío
    status.textContent = "Mensaje enviado con éxito.";
    status.style.color = "green";
    form.reset();
  });
}
