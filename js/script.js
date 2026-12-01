/* INTRE | PSICOLOXÍA · Menú móvil, mapa bajo petición y formulario de contacto por WhatsApp */
(function () {
  'use strict';

  // Menú lateral en móvil
  var boton = document.querySelector('.nav-toggle'), menu = document.getElementById('menu-principal');
  if (boton && menu) {
    var cambiar = function (abrir) {
      menu.classList.toggle('abierto', abrir);
      document.body.classList.toggle('menu-abierto', abrir);
      boton.setAttribute('aria-expanded', String(abrir));
      boton.setAttribute('aria-label', abrir ? 'Cerrar menú' : 'Abrir menú');
    };
    boton.addEventListener('click', function () { cambiar(!menu.classList.contains('abierto')); });
    var fondo = document.querySelector('[data-cerrar-menu]');
    if (fondo) { fondo.addEventListener('click', function () { cambiar(false); }); }
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menu.classList.contains('abierto')) { cambiar(false); boton.focus(); }
    });
  }

  // Mapa de Google: solo se carga cuando la persona lo pide
  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-mapa-cargar]');
    if (!btn) { return; }
    var cont = btn.closest('[data-mapa]'), marco = document.createElement('iframe');
    marco.src = btn.getAttribute('data-src');
    marco.title = btn.getAttribute('data-titulo') || 'Mapa';
    marco.width = '100%'; marco.height = '100%'; marco.style.border = '0';
    marco.setAttribute('allowfullscreen', ''); marco.referrerPolicy = 'no-referrer-when-downgrade';
    cont.textContent = ''; cont.appendChild(marco);
  });

  // Contacto: el mensaje se prepara y se envía por WhatsApp
  var form = document.getElementById('psicoForm');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var nombre = document.getElementById('nombreCompleto').value.trim();
      var consulta = document.getElementById('consulta').value.trim();
      if (!nombre || !consulta) { window.alert('Por favor, rellena todos los campos.'); return; }
      var texto = 'Hola, mi nombre es ' + nombre + '.\nDeseo realizar la siguiente consulta psicológica:\n' + consulta;
      window.open('https://wa.me/' + (form.getAttribute('data-whatsapp') || '34623262118') + '?text=' + encodeURIComponent(texto), '_blank', 'noopener');
    });
  }
})();
