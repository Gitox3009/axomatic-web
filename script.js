document.addEventListener('DOMContentLoaded', () => {
  const menuButton = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (menuButton && navLinks) {
    menuButton.addEventListener('click', () => {
      const open = navLinks.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(open));
      menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
    });
    navLinks.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Abrir menú');
    }));
  }

  const filters = document.querySelectorAll('.filter');
  const cards = document.querySelectorAll('.solution-card');
  filters.forEach(button => button.addEventListener('click', () => {
    filters.forEach(item => item.classList.remove('active'));
    button.classList.add('active');
    const filter = button.dataset.filter;
    cards.forEach(card => {
      const categories = (card.dataset.category || '').split(' ');
      card.classList.toggle('is-hidden', filter !== 'all' && !categories.includes(filter));
    });
  }));

  const employees = document.getElementById('employees');
  const hours = document.getElementById('hours');
  const hourly = document.getElementById('hourly');
  const format = value => new Intl.NumberFormat('es-ES').format(value);
  function updateCalculator() {
    if (!employees || !hours || !hourly) return;
    const people = Number(employees.value);
    const weeklyHours = Number(hours.value);
    const hourlyCost = Number(hourly.value);
    const annualHours = people * weeklyHours * 52;
    const annualCost = annualHours * hourlyCost;
    document.getElementById('employees-value').textContent = people;
    document.getElementById('hours-value').textContent = weeklyHours + ' h';
    document.getElementById('hourly-value').textContent = hourlyCost + ' €';
    document.getElementById('annual-hours').innerHTML = format(annualHours) + ' <small>h</small>';
    document.getElementById('annual-cost').innerHTML = format(annualCost) + ' <small>€</small>';
  }
  [employees, hours, hourly].forEach(input => input && input.addEventListener('input', updateCalculator));
  updateCalculator();

  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  const form = document.getElementById('contact-form');
  const hint = document.getElementById('form-hint');
  if (form && hint) {
    form.addEventListener('submit', event => {
      event.preventDefault();
      hint.textContent = 'El diseño está listo, pero falta conectar tu endpoint de Formspree para recibir solicitudes. Añade la URL del formulario en la configuración antes de publicarlo.';
      hint.style.color = '#fbbf24';
    });
  }
});