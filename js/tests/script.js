export function setupInfiniteCarousel(trackId, visible, size, autoplayDelay = 0) {
  const track = document.getElementById(trackId);
  if (!track) return null;

  let slides = Array.from(track.children);
  const total = slides.length;
  if (total === 0) return null;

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

  let autoplay;
  if (autoplayDelay > 0) {
    autoplay = setInterval(() => move(1), autoplayDelay);

    track.addEventListener('mouseenter', () => clearInterval(autoplay));
    track.addEventListener('mouseleave', () => {
      autoplay = setInterval(() => move(1), autoplayDelay);
    });
  }

  return { move };
}

export function setupAutoplayInfiniteCarousel(trackId, visible, size, delay) {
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

export function initCarousels() {
  setupAutoplayInfiniteCarousel('trackAparitii', 3, 300, 2000);

  const clientiMin = setupInfiniteCarousel('trackClientiMin', 3, 300, 3000);
  const galerie = setupInfiniteCarousel('trackGalerieFoto', 3, 300);
  const resurse = setupInfiniteCarousel('trackResurse', 3, 300);
  const articole = setupInfiniteCarousel('trackArticole', 3, 300);
  const clienti = setupInfiniteCarousel('trackClienti', 3, 300);

  if (clientiMin) window.moveClientiMin = clientiMin.move;
  if (galerie) window.moveGalerieFoto = galerie.move;
  if (resurse) window.moveResurse = resurse.move;
  if (articole) window.moveArticole = articole.move;
  if (clienti) window.moveClienti = clienti.move;
}