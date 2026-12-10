// Datos compartidos por todas las propuestas. Completar con los reales antes de publicar.
const CONTACTO = {
  whatsapp: '5490000000000', // formato internacional sin + ni espacios
  mensaje: 'Hola Yazmin, tengo una idea para un evento y me gustaría charlarla.',
  instagram: 'https://www.instagram.com/',
  tiktok: 'https://www.tiktok.com/',
  linkedin: 'https://www.linkedin.com/',
};

// Galería: subí los archivos a assets/galeria/ y agregalos así (rutas desde la raíz del sitio):
//   { tipo: 'foto', src: 'assets/galeria/casamiento-1.jpg', titulo: 'Casamiento · montaje' },
//   { tipo: 'video', src: 'assets/galeria/recital.mp4', poster: 'assets/galeria/recital.jpg', titulo: 'Recital · detrás de escena' },
const GALERIA = [];

// Lugares de muestra mientras la galería está vacía
const GALERIA_VACIA = [
  { tipo: 'video', titulo: 'Concierto' }, { tipo: 'foto', titulo: 'Cumpleaños' },
  { tipo: 'foto', titulo: 'Casamiento' }, { tipo: 'video', titulo: 'Fiesta' },
  { tipo: 'foto', titulo: 'Al aire libre' }, { tipo: 'foto', titulo: 'Show' },
];

const RAIZ = new URL('.', document.currentScript.src);
const enRaiz = (ruta) => (ruta ? new URL(ruta, RAIZ).href : '');
const WA = `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(CONTACTO.mensaje)}`;

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('[data-wa]').forEach((a) => Object.assign(a, { href: WA, target: '_blank', rel: 'noopener' }));
  document.querySelectorAll('[data-red]').forEach((a) => Object.assign(a, { href: CONTACTO[a.dataset.red], target: '_blank', rel: 'noopener' }));
  document.querySelectorAll('[data-anio]').forEach((n) => { n.textContent = new Date().getFullYear(); });
  document.querySelectorAll('[data-galeria]').forEach(armarGaleria);
});

// Pinta la galería dentro de un <ol data-galeria> y usa el <dialog data-visor> de la página
function armarGaleria(lista) {
  const visor = document.querySelector('[data-visor]');
  const medio = visor?.querySelector('[data-visor-medio]');
  const pie = visor?.querySelector('[data-visor-pie]');
  const items = GALERIA.length ? GALERIA : GALERIA_VACIA;
  items.forEach((item, i) => {
    const li = document.createElement('li');
    li.className = GALERIA.length ? 'g-item' : 'g-item g-vacio';
    li.dataset.tipo = item.tipo;
    const etiqueta = item.tipo === 'video' ? 'Video' : 'Foto';
    if (!GALERIA.length) {
      li.innerHTML = `<span class="g-num">${String(i + 1).padStart(2, '0')}</span><span class="g-tipo">${etiqueta}</span><span class="g-titulo"></span><span class="g-pronto">Próximamente</span>`;
      li.querySelector('.g-titulo').textContent = item.titulo;
    } else {
      const b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', `Ver ${etiqueta.toLowerCase()}: ${item.titulo}`);
      b.innerHTML = `<img alt="" loading="lazy"><span class="g-num">${String(i + 1).padStart(2, '0')}</span><span class="g-tipo">${etiqueta}</span><span class="g-titulo"></span>`;
      b.querySelector('img').src = enRaiz(item.tipo === 'video' ? item.poster : item.src);
      b.querySelector('.g-titulo').textContent = item.titulo;
      b.addEventListener('click', () => {
        const m = document.createElement(item.tipo === 'video' ? 'video' : 'img');
        m.src = enRaiz(item.src);
        if (item.tipo === 'video') Object.assign(m, { controls: true, autoplay: true, playsInline: true, poster: enRaiz(item.poster) });
        else m.alt = item.titulo;
        medio.replaceChildren(m);
        pie.textContent = item.titulo;
        visor.showModal();
      });
      li.append(b);
    }
    lista.append(li);
  });
  if (!visor) return;
  visor.querySelector('[data-visor-cerrar]').addEventListener('click', () => visor.close());
  visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });
  visor.addEventListener('close', () => medio.replaceChildren());
}
