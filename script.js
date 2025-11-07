const form = document.getElementById('form');
form.addEventListener('submit', e => {
e.preventDefault();
alert('Gracias. Tu solicitud de reserva fue enviada.');
form.reset();
});