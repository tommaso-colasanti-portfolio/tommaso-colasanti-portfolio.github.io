'use strict';
const filterButtons = document.querySelectorAll('[data-filter]');
const workCards = document.querySelectorAll('.work-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let visible = 0;
  workCards.forEach(card => {
    card.hidden = category !== 'all' && card.dataset.category !== category;
    if (!card.hidden) visible++;
  });
  document.getElementById('project-count').textContent = visible + (visible === 1 ? ' progetto' : ' progetti');
}));

// Keep section navigation without adding fragments to the address bar.
function goToSection(hash, smooth) {
  const target = document.getElementById(hash.slice(1));
  if (!target) return false;
  target.scrollIntoView({behavior: smooth && !matchMedia('(prefers-reduced-motion: reduce)').matches ? 'smooth' : 'instant', block:'start'});
  return true;
}
document.querySelectorAll('a[href^="#"]').forEach(link => link.addEventListener('click', event => {
  if(event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  if(goToSection(link.hash, true)) { event.preventDefault(); history.replaceState(null, '', '/'); }
}));
window.addEventListener('load', () => {
  const hash=location.hash;
  if(hash && goToSection(hash, false)) history.replaceState(null, '', '/');
});

// A small portrait easter egg; each variation uses the same framing.
const portraitButton = document.querySelector('.portrait-toggle');
if (portraitButton) {
  const portrait = portraitButton.querySelector('img');
  const sources = {
    def: {src:'files/tommaso-def-960.webp', srcset:'files/tommaso-def-480.webp 480w, files/tommaso-def-960.webp 960w'},
    maya: {src:'files/tommaso-maya-960.webp', srcset:'files/tommaso-maya-480.webp 480w, files/tommaso-maya-960.webp 960w'},
    disegno: {src:'files/tommaso-disegno-960.webp', srcset:'files/tommaso-disegno-480.webp 480w, files/tommaso-disegno-960.webp 960w'},
    john: {src:'files/foto%20def%20john.jpeg', srcset:'files/foto%20def%20john.jpeg 864w'},
    pixel: {src:'files/foto%20def%20pixel.jpeg', srcset:'files/foto%20def%20pixel.jpeg 864w'},
    poligoni: {src:'files/foto%20def%20poligoni.jpeg', srcset:'files/foto%20def%20poligoni.jpeg 864w'},
    einstein: {src:'files/foto%20def%20einstein.jpeg', srcset:'files/foto%20def%20einstein.jpeg 864w'}
  };
  const styles = ['def', 'maya', 'def', 'disegno', 'def', 'john', 'def', 'pixel', 'def', 'poligoni', 'def', 'einstein'];
  const labels = {def:'Tommaso Colasanti al lavoro', maya:'Tommaso Colasanti al lavoro, versione Maya', disegno:'Tommaso Colasanti al lavoro, versione disegno', john:'Tommaso Colasanti al lavoro, versione John', pixel:'Tommaso Colasanti al lavoro, versione Pixel', poligoni:'Tommaso Colasanti al lavoro, versione Poligoni', einstein:'Tommaso Colasanti al lavoro, versione Einstein'};
  let step = 0;
  let changing = false;
  portraitButton.addEventListener('click', async () => {
    if (changing) return;
    changing = true;
    const next = (step + 1) % styles.length;
    const style = styles[next];
    const {src,srcset} = sources[style];
    const preload = new Image();
    preload.sizes = portrait.sizes;
    preload.srcset = srcset;
    preload.src = src;
    try {
      await preload.decode();
      const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!reduce) await portrait.animate([{opacity:1},{opacity:0}], {duration:100,fill:'forwards'}).finished;
      portrait.srcset = srcset;
      portrait.src = src;
      portrait.alt = labels[style];
      step = next;
      portrait.getAnimations().forEach(animation => animation.cancel());
      if (!reduce) await portrait.animate([{opacity:0},{opacity:1}], {duration:180,easing:'ease-out'}).finished;
    } catch (error) {
      portrait.getAnimations().forEach(animation => animation.cancel());
    } finally { changing = false; }
  });
}
