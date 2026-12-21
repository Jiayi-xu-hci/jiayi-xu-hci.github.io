'use strict';
const one = (selector, scope = document) => scope.querySelector(selector);
const all = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));
function button(text, fn) {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = text;
  b.addEventListener('click', fn);
  return b;
}

// All films stay on the homepage. Visitors start playback explicitly.
const projects = all('.project');
const strip = one('.strip');
const auto = matchMedia('(prefers-reduced-motion: no-preference)');
const motion = one('.motion');
const dialog = one('#player');
const player = one('video', dialog);
const bio = one('#bio-panel');
let inView = true, paused = true, current = 0;
function updatePreview() {
  const clip = one('video', projects[current]);
  if (paused || !inView || document.hidden) all('.strip video').forEach(v => v.pause());
  motion.hidden = false;
  motion.textContent = paused ? 'Preview ▶' : 'Pause Ⅱ';
  motion.title = paused ? 'Play preview' : 'Pause preview';
  motion.setAttribute('aria-label', motion.title);
  if (paused || !inView || document.hidden || dialog.open || bio.open) {
    clip.pause();
  } else {
    clip.play().catch(() => {
      if (clip === one('video', projects[current]) && inView && !dialog.open && !bio.open && !document.hidden) {
        paused = true;
        motion.title = 'Play preview';
        motion.setAttribute('aria-label', motion.title);
        motion.textContent = 'Preview ▶';
      }
    });
  }
}
function choose(i) {
  current = i;
  projects.forEach((card, k) => {
    one('video', strip.children[k]).pause();
    card.hidden = i !== k;
    if (card.hidden) one('video', card).pause();
    strip.children[k].setAttribute('aria-pressed', k === i);
  });
  updatePreview();
}
projects.forEach((card,i) => {
  const preview = one('.thumb video', card);
  const name = one('h3', card).textContent;
  const item = button(name, () => choose(i));
  const tile = preview.cloneNode(false);
  tile.removeAttribute('data-full');
  tile.setAttribute('aria-hidden', 'true');
  tile.muted = true;
  item.prepend(tile);
  item.addEventListener('mouseenter', () => {
    if (auto.matches && !document.hidden && !dialog.open && !bio.open && matchMedia('(hover:hover)').matches) {
      tile.play().catch(() => {});
    }
  });
  item.addEventListener('mouseleave', () => tile.pause());
  item.title = name;
  strip.append(item);
  one('.thumb',card).addEventListener('click', () => {
    preview.pause();
    player.src = preview.dataset.full;
    player.poster = preview.poster;
    one('.caption',dialog).textContent = name + ' · ' + one('.project-venue',card).textContent;
    const details = one('.project-body', card).cloneNode(true);
    one('h3',details).remove();
    one('.project-venue',details).remove();
    one('.project-body',dialog)?.remove();
    dialog.append(details);
    dialog.showModal();
    player.play().catch(() => {});
  });
});
choose(2);
motion.addEventListener('click', () => { paused = !paused; updatePreview(); });
auto.addEventListener('change', () => { paused = true; updatePreview(); });
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  updatePreview();
}).observe(one('.stage'));
document.addEventListener('visibilitychange',updatePreview);
one('#bio-button').addEventListener('click',() => {bio.showModal(); updatePreview();});
for (const modal of [dialog,bio]) {
  one('.close',modal).addEventListener('click',() => modal.close());
  modal.addEventListener('click',e => {
    if(e.target !== modal) return;
    const r = modal.getBoundingClientRect();
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) modal.close();
  });
  modal.addEventListener('close',() => {
    if(modal === dialog) {player.pause(); player.removeAttribute('src'); player.load();}
    updatePreview();
  });
}
all('.thread a').forEach(link => {
  const clip = one('video',link);
  link.addEventListener('mouseenter', () => {
    if (auto.matches && matchMedia('(hover:hover)').matches) clip.play().catch(()=>{});
  });
  link.addEventListener('mouseleave', () => clip.pause());
});

// Section links, including a native keyboard-accessible compact menu.
const menu = one('#menu');
const nav = one('#sections');
function menuOpen(open) {
  menu.setAttribute('aria-expanded',open);
  nav.classList.toggle('opened',open);
}
menu.addEventListener('click', () => menuOpen(!nav.classList.contains('opened')));
document.addEventListener('click',e => {if(e.target !== menu) menuOpen(false);});
document.addEventListener('keydown',e => {
  if(e.key === 'Escape' && nav.classList.contains('opened')) {menuOpen(false);menu.focus();}
});
const links = all('a',nav);
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(link => {
      const active = link.hash === '#' + e.target.id;
      link.classList.toggle('active',active);
      if(active) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
  });
}, {rootMargin:'-42% 0px -46% 0px'});
all('main > section').forEach(section => observer.observe(section));

// Measure whole rows. Nothing is cut at the bottom of a page. An unusually
// tall single record may grow the section, so it remains readable with zoom.
const refresh = [];
function pager(section, initial) {
  const container = one(section);
  const bar = document.createElement('div');
  bar.className = 'paging';
  const label = document.createElement('span');
  label.setAttribute('aria-live','polite');
  const prev = button('← Previous', () => render(index-1));
  const next = button('Next →', () => render(index+1));
  bar.append(prev,label,next);
  container.append(bar);
  let pages=[], index=0, items=[];
  function render(n) {
    index = Math.max(0,Math.min(n,pages.length-1));
    const visible = new Set(pages[index]);
    items.forEach(item=>item.hidden=!visible.has(item));
    prev.disabled = !index;
    next.disabled = index >= pages.length-1;
    bar.style.visibility = pages.length<=1 ? 'hidden':'visible';
    const first = items.indexOf(pages[index][0])+1;
    label.textContent = first + '–' + (first + visible.size - 1) + ' of ' + items.length;
  }
  function measure(rows) {
    if (rows) {items = rows;index=0;}
    if (!items.length) return;
    const keep = rows ? null : pages[index]?.[0];
    items.forEach(item=>item.hidden=false);
    const style = getComputedStyle(container);
    const inner = parseFloat(style.minHeight) - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
    const heights = items.map(item=>item.getBoundingClientRect().height);
    const other = [...container.children].filter(el=>!el.hidden && el.tagName!=='DIALOG').reduce((h,el) => {
      const cs=getComputedStyle(el);
      if(cs.display==='none') return h;
      return h+el.getBoundingClientRect().height+parseFloat(cs.marginTop)+parseFloat(cs.marginBottom);
    },0) - heights.reduce((a,b)=>a+b,0);
    const room=inner-other-8;
    pages=[[]];
    let used=0;
    heights.forEach((h,i)=>{
      if (used && used+h > room) {pages.push([]);used=0;}
      pages[pages.length-1].push(items[i]);
      used+=h;
    });
    render(keep?pages.findIndex(page=>page.includes(keep)):0);
  }
  refresh.push(()=>measure());
  if (initial) measure(initial);
  return measure;
}
pager('#news',all('#news li'));
pager('#media',all('#media li'));
const cv = all('.cv-part');
const pageCV = pager('#cv');
const cvNav = one('.cv-nav');
function chooseCV(index) {
  cv.forEach((part,i)=>{
    part.hidden = i!==index;
    cvNav.children[i].setAttribute('aria-pressed',i===index);
  });
  pageCV(all('li',cv[index]));
}
cv.forEach((part,i)=>cvNav.append(button(one('h3',part).textContent,()=>chooseCV(i))));
chooseCV(0);
all('[data-cv]').forEach(link=>link.addEventListener('click',()=>{
  const idx = cv.findIndex(part => one('h3',part).textContent.startsWith(link.dataset.cv));
  if(idx>=0) chooseCV(idx);
}));

// Existing publication records, browsable by year or type. Patents remain separate.
const types={journal:'Journal',conference:'Conference',demo:'Demo',domestic:'Domestic (JP)',article:'Article'};
const pubs=all('#pubList .pub');
const tabs=one('#pubTabs');
const papers=one('#pubList');
const patentList=one('#publications .rows');
const pagePubs=pager('#publications');
const records=document.createElement('ol');
records.className='records';
papers.replaceChildren(records);
let mode='year';
function filterPapers(key) {
  all('button',tabs).forEach(b=>b.setAttribute('aria-selected',String(b.dataset.key===key)));
  const chosen=pubs.filter(p=>p.dataset[mode]===key);
  if(mode==='year') chosen.sort((a,b)=>Object.keys(types).indexOf(a.dataset.type)-Object.keys(types).indexOf(b.dataset.type));
  else chosen.sort((a,b)=>b.dataset.year-a.dataset.year);
  records.replaceChildren(...chosen);
  pagePubs(chosen);
}
function groupPapers(nextMode) {
  mode=nextMode;
  const patents=mode==='patent';
  all('.seg button').forEach(b=>{
    b.classList.toggle('on',b.dataset.by===mode);
    b.setAttribute('aria-pressed',String(b.dataset.by===mode));
  });
  one('.patents-heading').hidden=patentList.hidden=!patents;
  one('.legend').hidden=tabs.hidden=papers.hidden=patents;
  if(patents){pagePubs(all('li',patentList));return;}
  const keys=mode==='year'?[...new Set(pubs.map(p=>p.dataset.year))].sort((a,b)=>b-a):Object.keys(types).filter(t=>pubs.some(p=>p.dataset.type===t));
  tabs.replaceChildren(...keys.map(key=>{
    const b=button(types[key]||key,()=>filterPapers(key));
    b.setAttribute('role','tab');
    b.dataset.key=key;
    const count=document.createElement('small');
    count.textContent=' '+pubs.filter(p=>p.dataset[mode]===key).length;
    b.append(count);
    return b;
  }));
  filterPapers(keys[0]);
}
all('.seg button').forEach(b=>b.addEventListener('click',()=>groupPapers(b.dataset.by)));
groupPapers('year');
let frame;
function resize() {
  cancelAnimationFrame(frame);
  frame=requestAnimationFrame(()=>refresh.forEach(fn=>fn()));
}
window.addEventListener('resize',resize);
document.fonts.ready.then(resize);
