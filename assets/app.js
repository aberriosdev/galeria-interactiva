const imagenPrincipal = document.querySelector('#imagen-principal');

const contenedorPrincipal = document.querySelector('#imagen-principal-container');

const thumbnails = document.querySelectorAll('.thumbnail');

thumbnails.forEach(thumbnail => {
  thumbnail.addEventListener('click', () => {
    
    imagenPrincipal.src = thumbnail.src;

    const textoAlt = thumbnail.alt;

    const pieExistente = document.querySelector('#pie-de-foto');
    if (pieExistente) {
      pieExistente.remove();
    }

    const pieDeFoto = document.createElement('p');
    pieDeFoto.id = 'pie-de-foto';
    pieDeFoto.textContent = textoAlt;

    contenedorPrincipal.appendChild(pieDeFoto);
  });
});
