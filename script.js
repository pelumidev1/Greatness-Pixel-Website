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

// Copyright years, so they never go stale. The markup carries a fallback for no-JS.
const thisYear = String(new Date().getFullYear());
document.querySelectorAll('[data-year]').forEach((slot) => { slot.textContent = thisYear; });

// The header blends with difference, which turns cyan over the scarlet panel. Watch a thin
// band at the top of the viewport and drop the blend while that panel occupies it.
const header = document.querySelector('.site-header');
const redPanel = document.querySelector('.section-red');
if (header && redPanel) {
  new IntersectionObserver(
    ([entry]) => header.classList.toggle('over-red', entry.isIntersecting),
    { rootMargin: '0px 0px -90% 0px', threshold: 0 }   // band must be taller than the header
  ).observe(redPanel);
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

// Hovering a service trails a frame of that work across the cursor. Pointer-only:
// touch fires synthetic hovers on tap, which would flash the image and leave it stuck.
const serviceList = document.querySelector('.service-list');
if (serviceList && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  const links = [...serviceList.querySelectorAll('a[data-frame]')];
  const gentle = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const follower = document.createElement('div');
  follower.className = 'frame-follow';
  follower.setAttribute('aria-hidden', 'true');
  follower.innerHTML = links.map((link) => `<img src="${link.dataset.frame}" alt="">`).join('');
  document.body.appendChild(follower);
  const frames = [...follower.querySelectorAll('img')];

  let targetX = 0, targetY = 0, x = 0, y = 0, ticking = null, placed = false;

  const loop = () => {
    const nextX = x + (targetX - x) * 0.14;
    const velocity = nextX - x;
    x = nextX;
    y += (targetY - y) * 0.14;
    const tilt = Math.max(-12, Math.min(12, velocity * 0.6));
    follower.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${tilt}deg)`;
    ticking = requestAnimationFrame(loop);
  };

  const place = () => {
    if (gentle) {                      // no trailing, no tilt — just the fade
      follower.style.transform = `translate3d(${targetX}px, ${targetY}px, 0)`;
      return;
    }
    if (!placed) { x = targetX; y = targetY; placed = true; }   // snap, don't fly in
    if (!ticking) loop();
  };

  // Keep the frame out of the type. It is held right of the longest service label and
  // inside the list's own vertical band, so it can never sit on the words or the heading.
  const limits = () => {
    const halfW = follower.offsetWidth / 2;
    const halfH = follower.offsetHeight / 2;
    // The label sits in a 7fr grid cell, so the element's box spans most of the row.
    // Range over its text to get where the words actually end.
    let labelRight = 0;
    const range = document.createRange();
    links.forEach((link) => {
      const label = link.querySelector('span');
      if (!label) return;
      range.selectNodeContents(label);
      labelRight = Math.max(labelRight, range.getBoundingClientRect().right);
    });
    const list = serviceList.getBoundingClientRect();
    const maxX = window.innerWidth - halfW - 20;
    return {
      minX: Math.min(labelRight + halfW + 28, maxX),   // never invert on a narrow window
      maxX,
      minY: list.top + halfH - 24,
      maxY: list.bottom - halfH + 24
    };
  };

  serviceList.addEventListener('pointermove', (event) => {
    const edge = limits();
    targetX = Math.min(Math.max(event.clientX + 120, edge.minX), edge.maxX);
    targetY = Math.min(Math.max(event.clientY, edge.minY), edge.maxY);
    place();
  });

  links.forEach((link, index) => {
    link.addEventListener('pointerenter', () => {
      frames.forEach((frame, i) => frame.classList.toggle('is-active', i === index));
      follower.classList.add('is-on');
    });
  });

  serviceList.addEventListener('pointerleave', () => {
    follower.classList.remove('is-on');
    placed = false;
    if (ticking) { cancelAnimationFrame(ticking); ticking = null; }
  });
}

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
    // The ball bursts and clears while the work panel is still rising, so it is fully
    // gone the moment that panel tops out — it must not hover over the rotating gallery.
    const openStart = workTop - vh * 0.3;
    const letterPhase = clamp(y / letterEnd);
    const gather = clamp(y / gatherEnd);
    const fall = clamp((y - gatherEnd) / Math.max(1, workTop - gatherEnd));
    const open = clamp((y - openStart) / Math.max(1, workTop - openStart));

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
