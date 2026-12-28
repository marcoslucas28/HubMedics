const button = document.querySelector('.menu-toggle');
const menu = document.querySelector('.nav');
const menu_open = document.querySelector('.menu-toggle-open');
const menu_close = document.querySelector('.menu-toggle-close');

button.addEventListener('click', () => {
     const aberto = button.getAttribute('aria-expanded') === 'true';

     button.setAttribute('aria-expanded', !aberto);
     menu.classList.toggle('active');
     menu_open.setAttribute('style', aberto ? 'display: block;' : 'display: none;');
     menu_close.setAttribute('style', aberto ? 'display: none;' : 'display: block;');
})