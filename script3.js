const { form } = require('Inicio');

if (form) {
    form.addEventListener('submit', function (event) {
      const nombre = document.getElementById('usuario').value.trim();
      const personaje = document.getElementById('personaje').value.trim();    
      const password = document.getElementById('password').value.trim();
      const Codigo = document.getElementById('Codigo').value.trim();

      if (nombre === "" || personaje === "" || password === "" || Codigo === "") {
      alert('Por favor, complete todos los campos del formulario.');
      return false;
    }
     return true;
     });
}
export const form = document.getElementById('Inicio');
