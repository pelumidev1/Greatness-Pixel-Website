const menuButton = document.querySelector('.menu-toggle');
const menu = document.querySelector('.menu');
const menuLinks = document.querySelectorAll('[data-menu-link]');
const progress = document.querySelector('.progress i');
const cursor = document.querySelector('.cursor');
const dialog = document.querySelector('.lightbox');
const dialogImage = dialog.querySelector('img');
const dialogTitle = dialog.querySelector('h2');

function setMenu(open) {
  menu.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  document.body.style.overflow = open ? 'hidden' : '';
}

menuButton.addEventListener('click', () => setMenu(!menu.classList.contains('is-open')));
menuLinks.forEach((link) => link.addEventListener('click', () => setMenu(false)));

window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max ? (window.scrollY / max) * 100 : 0}%`;
}, { passive: true });

if (window.matchMedia('(pointer:fine)').matches && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('pointermove', ({ clientX, clientY }) => {
    cursor.style.transform = `translate(${clientX}px, ${clientY}px)`;
  });
  document.querySelectorAll('a, button').forEach((element) => {
    element.addEventListener('pointerenter', () => cursor.classList.add('is-active'));
    element.addEventListener('pointerleave', () => cursor.classList.remove('is-active'));
  });
}

const hero = document.querySelector('.hero');
if (hero) {
  let started = false;
  const play = () => {
    if (started) return;
    started = true;
    requestAnimationFrame(() => hero.classList.add('is-ready'));
  };
  // Wait for webfonts so the headline doesn't reflow mid-transition...
  (document.fonts ? document.fonts.ready : Promise.resolve()).then(play);
  // ...but never leave the hero hidden if the font request stalls or is blocked.
  setTimeout(play, 1200);
}

const reveal = new IntersectionObserver((entries) => {
  entries.forEach((entry) => entry.isIntersecting && entry.target.classList.add('is-visible'));
}, { threshold: .15 });
document.querySelectorAll('.image-reveal').forEach((element) => reveal.observe(element));

// The word "memory." gathers into a sphere of photographs and falls into the work panel.
// Decorative and scroll-linked, so it is skipped entirely under reduced motion.
const accent = document.querySelector('.hero h1 .accent');
const workPanel = document.querySelector('#work');
if (accent && workPanel && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const letters = [...accent.textContent].map((character) => {
    const span = document.createElement('span');
    span.className = 'mem-letter';
    span.textContent = character;
    return span;
  });
  accent.textContent = '';
  letters.forEach((letter) => accent.appendChild(letter));

  const frames = ['ariens-baby', 'red-heritage', 'white-portrait', 'teal-gown', 'birthday-editorial', 'lime-editorial'];
  const ball = document.createElement('div');
  ball.className = 'memory-ball';
  ball.setAttribute('aria-hidden', 'true');
  ball.innerHTML = frames.map((name, i) => `<img src="gallery/${name}.jpg" alt="" style="--i:${i}">`).join('') + '<span class="sheen"></span>';
  document.body.appendChild(ball);

  const clamp = (value) => (value < 0 ? 0 : value > 1 ? 1 : value);
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  let startX = 0, startY = 0, endX = 0, endY = 0, workTop = 0, offsets = [];

  const measure = () => {
    letters.forEach((letter) => { letter.style.transform = ''; letter.style.opacity = ''; });
    const box = accent.getBoundingClientRect();
    startX = box.left + box.width / 2;
    startY = box.top + box.height / 2;
    endX = window.innerWidth / 2;
    // offsetTop on a sticky element includes its current sticky shift, so it is wrong
    // whenever we remeasure mid-scroll. Sum the preceding panels instead — offsetHeight
    // is unaffected by sticky positioning.
    workTop = workPanel.parentElement.offsetTop;
    for (let sib = workPanel.previousElementSibling; sib; sib = sib.previousElementSibling) {
      workTop += sib.offsetHeight;
    }
    // Land on the reel's real on-screen centre, accounting for how the work panel pins.
    const reel = workPanel.querySelector('.reel');
    const pin = Math.min(0, window.innerHeight - workPanel.offsetHeight);
    endY = reel ? reel.offsetTop + pin + reel.offsetHeight / 2 : window.innerHeight * 0.5;
    offsets = letters.map((letter) => {
      const r = letter.getBoundingClientRect();
      return { dx: startX - (r.left + r.width / 2), dy: startY - (r.top + r.height / 2) };
    });
  };

  const draw = () => {
    const y = window.scrollY;
    const vh = window.innerHeight;
    // The panel above slides over the hero and hides the word at ~0.33vh, so the letters
    // finish collapsing before then. The ball floats above every panel, so its formation
    // is what carries the slower gather.
    const letterEnd = vh * 0.32;
    const gatherEnd = vh * 0.85;
    const openEnd = workTop + vh * 0.4;
    const letterPhase = clamp(y / letterEnd);
    const gather = clamp(y / gatherEnd);
    const fall = clamp((y - gatherEnd) / Math.max(1, workTop - gatherEnd));
    const open = clamp((y - workTop) / Math.max(1, openEnd - workTop));

    letters.forEach((letter, i) => {
      const t = clamp(letterPhase * 1.18 - i * 0.035);
      const o = offsets[i] || { dx: 0, dy: 0 };
      letter.style.transform = `translate(${o.dx * t}px, ${o.dy * t}px) scale(${1 - 0.84 * t}) rotate(${t * (i % 2 ? 30 : -30)}deg)`;
      letter.style.opacity = String(1 - t);
    });

    // Horizontal drift eases out. Vertically it is lobbed: the sine term makes it fall
    // well below the target mid-flight, then settle — a straight line read as a rise,
    // because the word sits lower in the hero than the reel does in the work panel.
    const x = startX + (endX - startX) * easeOut(fall);
    const dropY = startY + (endY - startY) * easeOut(fall) + vh * 0.38 * Math.sin(Math.PI * fall);
    const scale = (0.34 + 0.66 * gather) * (1 + open * 2.1);
    ball.style.transform = `translate3d(${x}px, ${dropY}px, 0) scale(${scale}) rotate(${fall * 180}deg)`;
    ball.style.opacity = String(clamp(gather) * (1 - open));
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { draw(); queued = false; });
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  const remeasure = () => { measure(); draw(); };   // synchronous pair, so no flash between them
  window.addEventListener('resize', remeasure);
  remeasure();
  // The start point depends on font metrics and on the hero entrance having settled.
  if (document.fonts) document.fonts.ready.then(remeasure);
  setTimeout(remeasure, 2000);
}

// Each panel pins at top 0 if it fits the viewport, or at a negative offset if it is
// taller — so its full height scrolls past before it holds and the next slides over it.
// Only the first three panels pin; the rest scroll normally.
const panels = [...document.querySelectorAll('main > section')].slice(0, 3);
const measurePins = () => panels.forEach((panel) => {
  panel.style.setProperty('--pin-top', `${Math.min(0, window.innerHeight - panel.offsetHeight)}px`);
});
measurePins();
let resizeTimer;
window.addEventListener('resize', () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(measurePins, 150);
});

// Content lifts in as its panel arrives. Classes are added by JS so a no-JS page
// renders everything visible, same gate as the hero entrance.
const revealGroups = ['.manifesto', '.work', '.services', '.testimonial', '.contact'];
const inView = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add('is-in');
    observer.unobserve(entry.target);
  });
}, { threshold: .2, rootMargin: '0px 0px -8% 0px' });

revealGroups.forEach((group) => {
  const scope = document.querySelector(group);
  if (!scope) return;
  const items = scope.querySelectorAll(':scope > .eyebrow, :scope > h2, :scope > .work-heading > *, :scope > .services-top, :scope > .manifesto-grid > *, :scope > .service-list a, :scope > blockquote, :scope > .quote-by, :scope > .contact-copy > *');
  items.forEach((item, index) => {
    item.classList.add('reveal');
    item.style.setProperty('--d', `${Math.min(index * 70, 420)}ms`);
    inView.observe(item);
  });
});

document.querySelectorAll('.project').forEach((project) => {
  project.querySelector('button').addEventListener('click', () => {
    dialogImage.src = project.dataset.image;
    dialogImage.alt = project.querySelector('img').alt;
    dialogTitle.textContent = project.dataset.title;
    dialog.showModal();
  });
});

dialog.querySelector('.lightbox-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
