/* Formulário de contato: ainda não envia nada (sem backend).
   Troque este arquivo quando houver um serviço de envio. */
(function () {
  'use strict';
  var form = document.getElementById('contact-form');
  if (!form) return;
  var note = document.getElementById('form-note');
  form.addEventListener('submit', function (ev) {
    ev.preventDefault();
    if (note) note.textContent = form.getAttribute('data-pending') || '';
  });
})();
