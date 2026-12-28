const services = document.querySelectorAll('.service-card');

const menu_toggle = document.querySelector('.menu-toggle');
const menu_nav = document.querySelector('.nav');
const menu_open = document.querySelector('.menu-toggle-open');
const menu_close = document.querySelector('.menu-toggle-close');

menu_toggle.addEventListener('click', () => {
     const aberto = menu_toggle.getAttribute('aria-expanded') === 'true';

     menu_toggle.setAttribute('aria-expanded', !aberto);
     menu_nav.classList.toggle('active');
     menu_open.setAttribute('style', aberto ? 'display: block;' : 'display: none;');
     menu_close.setAttribute('style', aberto ? 'display: none;' : 'display: block;');
});

services.forEach((service) => {
     service.addEventListener('mouseover', () => {
          service.classList.add('selected')
          services.forEach((otherService) => {
               if (otherService !== service) {
                    otherService.classList.remove('selected');
               }
          });
     });
     service.addEventListener('mouseout', () => {
          service.classList.remove('selected');
     });
});
    
            