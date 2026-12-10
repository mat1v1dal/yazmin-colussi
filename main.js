// Datos de contacto: completar con los reales antes de publicar.
const CONTACTO = {
  whatsapp: '5490000000000', // formato internacional sin + ni espacios
  mensaje: 'Hola Yazmin, tengo una idea para un evento y me gustaría charlarla.',
  instagram: 'https://www.instagram.com/',
  tiktok: 'https://www.tiktok.com/',
  linkedin: 'https://www.linkedin.com/',
};

// Galería: cada foto o video ocupa un lugar del álbum, en orden.
// Subí los archivos a assets/galeria/ y agregalos así:
//   { tipo: 'foto', src: 'assets/galeria/casamiento-1.jpg', titulo: 'Casamiento · montaje' },
//   { tipo: 'video', src: 'assets/galeria/recital.mp4', poster: 'assets/galeria/recital.jpg', titulo: 'Recital · detrás de escena' },
const GALERIA = [];

const wa = `https://wa.me/${CONTACTO.whatsapp}?text=${encodeURIComponent(CONTACTO.mensaje)}`;
document.querySelectorAll('[data-wa]').forEach((a) => {
  a.href = wa;
  a.target = '_blank';
  a.rel = 'noopener';
});
document.querySelectorAll('[data-red]').forEach((a) => {
  a.href = CONTACTO[a.dataset.red];
  a.target = '_blank';
  a.rel = 'noopener';
});
document.querySelectorAll('[data-anio]').forEach((n) => { n.textContent = new Date().getFullYear(); });

// Código de barras determinístico a partir del texto
document.querySelectorAll('[data-barcode]').forEach((el) => {
  const txt = el.dataset.barcode;
  const frag = document.createDocumentFragment();
  for (let i = 0; i < txt.length * 2; i++) {
    const c = txt.charCodeAt(i % txt.length) + i * 7;
    const bar = document.createElement('i');
    bar.style.width = `${(c % 3) + 1}px`;
    bar.style.marginRight = `${((c >> 2) % 3) + 1}px`;
    frag.appendChild(bar);
  }
  el.appendChild(frag);
});

// Galería: llena los lugares y abre el visor
const visor = document.querySelector('.visor');
const visorMedio = visor.querySelector('.visor-medio');
const album = document.querySelector('.album');
const tuyo = album.querySelector('.lugar-tuyo');
const vacios = [...album.querySelectorAll('.lugar:not(.lugar-tuyo)')];
GALERIA.forEach((item, i) => {
  const li = vacios[i] || album.insertBefore(document.createElement('li'), tuyo);
  li.className = 'lugar lugar-lleno';
  li.dataset.tipo = item.tipo;
  li.replaceChildren();
  const b = document.createElement('button');
  b.type = 'button';
  b.setAttribute('aria-label', `Ver ${item.tipo === 'video' ? 'video' : 'foto'}: ${item.titulo}`);
  const img = document.createElement('img');
  img.src = item.tipo === 'video' ? item.poster : item.src;
  img.alt = '';
  img.loading = 'lazy';
  b.append(img);
  b.insertAdjacentHTML('beforeend', `<span class="lugar-num">${i + 1}</span><span class="lugar-tipo">${item.tipo === 'video' ? 'Video' : 'Foto'}</span><span class="lugar-pie"></span>`);
  b.querySelector('.lugar-pie').textContent = item.titulo;
  b.addEventListener('click', () => {
    const m = document.createElement(item.tipo === 'video' ? 'video' : 'img');
    m.src = item.src;
    if (item.tipo === 'video') Object.assign(m, { controls: true, autoplay: true, playsInline: true, poster: item.poster || '' });
    else m.alt = item.titulo;
    visorMedio.replaceChildren(m);
    visor.querySelector('.visor-pie').textContent = item.titulo;
    visor.showModal();
  });
  li.append(b);
});
tuyo.querySelector('.lugar-num').textContent = album.children.length;
visor.querySelector('.visor-cerrar').addEventListener('click', () => visor.close());
visor.addEventListener('click', (e) => { if (e.target === visor) visor.close(); });
visor.addEventListener('close', () => visorMedio.replaceChildren());

// Barra superior sólida al bajar
const barra = document.querySelector('.barra');
const marcarBarra = () => barra.classList.toggle('solida', scrollY > 40);
addEventListener('scroll', marcarBarra, { passive: true });
marcarBarra();

// Tildes y figuritas se marcan al entrar en pantalla
const io = new IntersectionObserver((entradas) => {
  entradas.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add(e.target.matches('.lugar') ? 'visto' : 'ok');
    io.unobserve(e.target);
  });
}, { rootMargin: '0px 0px -15% 0px' });
document.querySelectorAll('.checklist li').forEach((li, i) => {
  li.querySelector('.tilde').style.transitionDelay = `${i * 120}ms`;
  io.observe(li);
});
document.querySelectorAll('.lugar:not(.lugar-tuyo)').forEach((l) => io.observe(l));

const quieto = matchMedia('(prefers-reduced-motion: reduce)').matches;
const agujeros = [...document.querySelectorAll('.agujero')];

if (quieto || !window.gsap) {
  agujeros.forEach((a) => a.classList.add('hecho'));
} else {
  gsap.registerPlugin(ScrollTrigger);

  // Credencial que se balancea en su cinta: péndulo amortiguado
  const rig = document.querySelector('.rig');
  const brillo = document.querySelector('.pase-brillo');
  let angulo = 0, vel = 0, objetivo = 0;
  gsap.ticker.add(() => {
    vel += (objetivo - angulo) * 0.018;
    vel *= 0.94;
    angulo += vel;
    rig.style.transform = `rotate(${angulo.toFixed(3)}deg)`;
    brillo.style.setProperty('--gx', `${40 - angulo * 6}%`);
  });
  addEventListener('pointermove', (e) => {
    objetivo = ((e.clientX / innerWidth) - 0.5) * -7;
  }, { passive: true });
  ScrollTrigger.create({
    onUpdate: (self) => { vel += gsap.utils.clamp(-1.2, 1.2, self.getVelocity() / -2500); },
  });
  // Entrada: la credencial cae y se balancea
  vel = 3.2;
  gsap.from('.rig', { yPercent: -60, duration: 1.4, ease: 'expo.out' });
  gsap.from('.inicio-texto > *', { y: 30, opacity: 0, duration: 1, ease: 'expo.out', stagger: 0.12, delay: 0.15 });

  // Pulseras que se cierran al entrar
  gsap.utils.toArray('.pulsera').forEach((p, i) => {
    gsap.from(p, {
      clipPath: i % 2 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)',
      duration: 1.1,
      ease: 'expo.out',
      scrollTrigger: { trigger: p, start: 'top 85%' },
    });
    gsap.from(p.querySelector('h3'), {
      xPercent: i % 2 ? 12 : -12, duration: 1.3, ease: 'expo.out',
      scrollTrigger: { trigger: p, start: 'top 85%' },
    });
  });

  // El dorso de la credencial gira al llegar
  gsap.from('.dorso', {
    rotateY: -28, rotateX: 6, y: 60, duration: 1.4, ease: 'expo.out',
    scrollTrigger: { trigger: '.habilita', start: 'top 75%' },
  });
  gsap.from('.sello', {
    scale: 2.4, opacity: 0, rotate: -40, duration: 0.5, ease: 'back.out(2)',
    scrollTrigger: { trigger: '.dorso', start: 'bottom 85%' },
  });

  // Proceso: recorrido horizontal fijado; cada paso perfora la credencial
  const pista = document.querySelector('.pista');
  const recorrido = () => Math.max(0, pista.scrollWidth - innerWidth);
  gsap.to(pista, {
    x: () => -recorrido(),
    ease: 'none',
    scrollTrigger: {
      trigger: '.proceso',
      start: 'top top',
      end: () => `+=${recorrido()}`,
      pin: true,
      scrub: 0.8,
      invalidateOnRefresh: true,
      onUpdate: (self) => {
        const hechos = Math.round(self.progress * (agujeros.length - 1)) + 1;
        agujeros.forEach((a, i) => a.classList.toggle('hecho', i < hechos && self.progress > 0.02));
      },
    },
  });
}
