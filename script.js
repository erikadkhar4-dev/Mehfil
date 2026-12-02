// ---- Dishes (edit this list: add or remove photos here) ----
const DISHES = [
  {img:'chicken-biryani.jpg', name:'Chicken Biryani', cat:'biryani', veg:false, desc:'Fragrant dum biryani with tender chicken, the house favourite.'},
  {img:'chicken-65.jpg', name:'Chicken 65', cat:'starters', veg:false, desc:'Spicy, crisp-fried Hyderabadi starter that guests love.'},
  {img:'chilli-chicken.jpg', name:'Chilli Chicken', cat:'starters', veg:false, desc:'Indo-Chinese chicken tossed in a hot, tangy sauce.'},
  {img:'malai-kebab.jpg', name:'Malai Kebab', cat:'starters', veg:false, desc:'Creamy, melt-in-the-mouth kebabs grilled to perfection.'},
  {img:'kadai-chicken.jpg', name:'Kadai Chicken', cat:'mains', veg:false, desc:'Chicken cooked with peppers and freshly ground kadai spices.'},
  {img:'kadai-paneer.jpg', name:'Kadai Paneer', cat:'mains', veg:true, desc:'Paneer in a thick, spiced tomato and pepper masala.'},
  {img:'chicken-sandwich.jpg', name:'Chicken Sandwich', cat:'sweets', veg:false, desc:'A quick, filling snack to go with chai.'},
  {img:'desserts.jpg', name:'Sweets & Desserts', cat:'sweets', veg:true, desc:'Sweet treats from the counter to finish your meal.'}
];

// ---- helpers ----
const $ = s => document.querySelector(s);
const slot = (src, label, alt) => {
  const d = document.createElement('div');
  d.className = 'img-slot';
  d.dataset.label = label;
  const i = document.createElement('img');
  i.src = src; i.alt = alt || label; i.loading = 'lazy';
  i.onerror = () => d.classList.add('noimg');
  d.appendChild(i);
  return d;
};

// ---- nav: solid on scroll + mobile menu ----
const navBar = $('.nav');
const onScroll = () => navBar.classList.toggle('solid', window.scrollY > 40);
window.addEventListener('scroll', onScroll); onScroll();
const burger = $('#burger'), nav = $('#nav');
burger.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));

// ---- menu grid ----
const grid = $('#menuGrid');
DISHES.forEach(d => {
  const card = document.createElement('article');
  card.className = 'dish';
  card.dataset.c = d.cat;
  card.appendChild(slot(d.img, d.name));
  const body = document.createElement('div');
  body.className = 'body';
  body.innerHTML = '<span class="badge ' + (d.veg ? 'veg' : 'non') + '">' + (d.veg ? 'Veg' : 'Non-veg') + '</span><h3>' + d.name + '</h3><p>' + d.desc + '</p>';
  card.appendChild(body);
  grid.appendChild(card);
});
$('#filters').addEventListener('click', e => {
  const b = e.target.closest('.chip'); if (!b) return;
  document.querySelectorAll('#filters .chip').forEach(c => c.classList.remove('active'));
  b.classList.add('active');
  const f = b.dataset.f;
  grid.querySelectorAll('.dish').forEach(c => {
    c.style.display = (f === 'all' || c.dataset.c === f) ? '' : 'none';
  });
});

// ---- gallery + lightbox ----
const lb = document.createElement('div');
lb.className = 'lightbox';
lb.innerHTML = '<img alt="">';
document.body.appendChild(lb);
lb.addEventListener('click', () => lb.classList.remove('open'));
const gal = $('#gallery-grid');
DISHES.forEach(d => {
  const s = slot(d.img, d.name);
  s.addEventListener('click', () => {
    lb.querySelector('img').src = d.img;
    lb.classList.add('open');
  });
  gal.appendChild(s);
});

// ---- busy-hours chart (12p to 11p) ----
const heights = [20,25,30,28,35,45,55,60,75,90,100,70];
const bars = $('#bars');
heights.forEach((h, i) => {
  const b = document.createElement('div');
  b.style.height = h + '%';
  if (h === 100) b.className = 'now';
  bars.appendChild(b);
});

// ---- table request -> WhatsApp ----
const dateInput = $('#date');
if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];
$('#resForm').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const msg = 'Hi Mehfil Restaurant, I would like to request a table.\n' +
    'Name: ' + f.get('name') + '\nPhone: ' + f.get('phone') + '\nDate: ' + f.get('date') +
    '\nTime: ' + f.get('time') + '\nGuests: ' + f.get('guests');
  window.open('https://wa.me/918297860121?text=' + encodeURIComponent(msg), '_blank');
});

// ---- footer year ----
$('#year').textContent = new Date().getFullYear();
