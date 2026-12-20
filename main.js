// Navigation: oben durchsichtig, beim Scrollen weiß
const nav = document.getElementById('nav'), burger = document.getElementById('burger'), menu = document.getElementById('menu');
const navPruefen = () => nav.classList.toggle('fest', scrollY > 60 || menu.classList.contains('open'));
addEventListener('scroll', navPruefen, { passive: true });
navPruefen();

// Mobilmenü
const menuSetzen = offen => {
  menu.classList.toggle('open', offen);
  burger.setAttribute('aria-expanded', offen);
  burger.setAttribute('aria-label', offen ? 'Close menu' : 'Open menu');
  navPruefen();
};
burger.addEventListener('click', () => menuSetzen(!menu.classList.contains('open')));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menuSetzen(false)));
addEventListener('keydown', e => { if (e.key === 'Escape') menuSetzen(false); });

// Karten mit data-was wählen im Formular gleich die passende Leistung aus
const form = document.getElementById('form');
document.querySelectorAll('[data-was]').forEach(a => a.addEventListener('click', () => { form.elements.was.value = a.dataset.was; }));

// Entwurf: Formular sendet nichts
form.addEventListener('submit', e => {
  e.preventDefault();
  form.reset();
  document.getElementById('ok').textContent = 'Thank you! This is a design concept, so nothing was sent.';
});

// Fotoband: Pfeile blättern um eine Bildbreite
const band = document.getElementById('band');
const blaettern = r => band.scrollBy({ left: r * band.querySelector('figure').offsetWidth * 1.05 });
document.getElementById('weiter').addEventListener('click', () => blaettern(1));
document.getElementById('zurueck').addEventListener('click', () => blaettern(-1));

// Video: am Handy kleinere Datei, bei „weniger Bewegung“ angehalten
const video = document.getElementById('video');
if (matchMedia('(max-width: 700px)').matches) { video.src = 'video/garden-360.mp4'; }
if (matchMedia('(prefers-reduced-motion: reduce)').matches) { video.removeAttribute('autoplay'); video.pause(); }
