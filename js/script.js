document.addEventListener('DOMContentLoaded', () => {
  setupAutoplayInfiniteCarousel('trackAparitii', 3, 300, 2000);

  const clientiMinCarousel = setupInfiniteCarousel('trackClientiMin', 3, 300, 3000);

  const galerieFotoCarousel = setupInfiniteCarousel('trackGalerieFoto', 3, 300);
  const resurseCarousel = setupInfiniteCarousel('trackResurse', 3, 300);
  const articoleCarousel = setupInfiniteCarousel('trackArticole', 3, 300);
  const clientiCarousel = setupInfiniteCarousel('trackClienti', 3, 300);

  if (clientiMinCarousel) window.moveClientiMin = clientiMinCarousel.move;
  if (galerieFotoCarousel) window.moveGalerieFoto = galerieFotoCarousel.move;
  if (resurseCarousel) window.moveResurse = resurseCarousel.move;
  if (articoleCarousel) window.moveArticole = articoleCarousel.move;
  if (clientiCarousel) window.moveClienti = clientiCarousel.move;
});


// 🔥 CAROUSEL INFINIT STABIL
function setupInfiniteCarousel(trackId, visible, size, autoplayDelay = 0) {
  const track = document.getElementById(trackId);
  if (!track) return null;

  let slides = Array.from(track.children);
  const total = slides.length;
  if (total === 0) return null;

  // 🔹 CLONE
  const firstClones = slides.slice(0, visible).map(s => s.cloneNode(true));
  const lastClones = slides.slice(-visible).map(s => s.cloneNode(true));

  lastClones.forEach(c => track.insertBefore(c, track.firstChild));
  firstClones.forEach(c => track.appendChild(c));

  slides = Array.from(track.children);

  let index = visible;
  let isAnimating = false;

  function getSize() {
     return slides[0].getBoundingClientRect().width;
  }

  function update(animate = true) {
    track.style.transition = animate ? 'transform 0.5s ease' : 'none';
    track.style.transform = `translateX(-${index * getSize()}px)`;
  }

  update(false);

  function move(direction) {
    if (isAnimating) return;

    isAnimating = true;
    index += direction;
    update(true);
  }

  track.addEventListener('transitionend', () => {
    // 🔥 LOOP CORECT (FĂRĂ GOLURI)
    if (index >= total + visible) {
      index = visible;
      update(false);
    }

    if (index < visible) {
      index = total;
      update(false);
    }

    isAnimating = false;
  });

  // 🔹 AUTOPLAY
  let autoplay;
  if (autoplayDelay > 0) {
    autoplay = setInterval(() => move(1), autoplayDelay);

    // pause la hover (UX mai bun)
    track.addEventListener('mouseenter', () => clearInterval(autoplay));
    track.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => move(1), autoplayDelay);
    });
  }

  return { move };
}


// 🔥 AUTOPLAY CONTINUU (SUPER SMOOTH)
function setupAutoplayInfiniteCarousel(trackId, visible, size, delay) {
  const track = document.getElementById(trackId);
  if (!track) return;

  let slides = Array.from(track.children);
  const total = slides.length;
  if (total === 0) return;

  const firstClones = slides.slice(0, visible).map(s => s.cloneNode(true));
  const lastClones = slides.slice(-visible).map(s => s.cloneNode(true));

  lastClones.forEach(c => track.insertBefore(c, track.firstChild));
  firstClones.forEach(c => track.appendChild(c));

  slides = Array.from(track.children);

  let index = visible;
  let isAnimating = false;

  function getSize() {
     return slides[0].getBoundingClientRect().width;
  }

  function update(animate = true) {
    track.style.transition = animate ? 'transform 0.5s linear' : 'none';
    track.style.transform = `translateX(-${index * getSize()}px)`;
  }

  update(false);

  function next() {
    if (isAnimating) return;

    isAnimating = true;
    index++;
    update(true);
  }

  track.addEventListener('transitionend', () => {
    if (index >= total + visible) {
      index = visible;
      update(false);
    }

    isAnimating = false;
  });

  setInterval(next, delay);
}