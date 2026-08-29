
const PRODUCTS_KEY = 'mmProducts';

const DEFAULT_PRODUCTS = [
  {
    id: 101,
    name: 'Industrial Inspection Kit',
    category: 'Inspection Equipment',
    description: 'Professional inspection support kit for field engineers and quality teams.',
    specs: ['Portable', 'Industrial Grade', 'Field Ready'],
    image: 'assets/facility.jpg',
    featured: true,
    visible: true,
    order: 1
  },
  {
    id: 102,
    name: 'Load Testing Accessories',
    category: 'Testing Equipment',
    description: 'Accessories and support components for safe lifting and load-testing operations.',
    specs: ['Heavy Duty', 'Safety Focused', 'Testing Support'],
    image: 'assets/hero-rig.jpg',
    featured: false,
    visible: true,
    order: 2
  },
  {
    id: 103,
    name: 'NDT Support Equipment',
    category: 'NDT',
    description: 'Industrial NDT support equipment for inspection, maintenance and QA workflows.',
    specs: ['NDT Ready', 'Portable', 'QA/QC Use'],
    image: 'assets/offshore.jpg',
    featured: true,
    visible: true,
    order: 3
  }
];

function loadProducts(){
  try {
    const stored = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || 'null');
    if(Array.isArray(stored)) return stored;
  } catch(e){}
  localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS));
  return [...DEFAULT_PRODUCTS];
}

let currentCategory = 'All';

function escapeHtml(v=''){
  return String(v).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));
}

function renderProductFilters(products){
  const cats = ['All', ...new Set(products.filter(p=>p.visible!==false).map(p=>p.category).filter(Boolean))];
  const wrap = document.getElementById('productFilters');
  wrap.innerHTML = cats.map(c => `<button class="${currentCategory===c?'active':''}" data-cat="${escapeHtml(c)}">${escapeHtml(c)}</button>`).join('');
  wrap.querySelectorAll('button').forEach(btn=>{
    btn.addEventListener('click',()=>{
      currentCategory = btn.dataset.cat;
      renderProducts();
    });
  });
}

function renderProducts(){
  const all = loadProducts().filter(p=>p.visible!==false).sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0));
  renderProductFilters(all);
  const q = (document.getElementById('productSearch')?.value || '').toLowerCase().trim();
  const filtered = all.filter(p => {
    const catOk = currentCategory==='All' || p.category===currentCategory;
    const hay = [p.name,p.category,p.description,...(p.specs||[])].join(' ').toLowerCase();
    return catOk && (!q || hay.includes(q));
  });
  const grid = document.getElementById('productGrid');
  const empty = document.getElementById('productsEmpty');
  grid.innerHTML = filtered.map(p=>`
    <article class="product-card">
      <div class="product-image">
        <img src="${escapeHtml(p.image || 'assets/facility.jpg')}" alt="${escapeHtml(p.name)}">
        ${p.featured ? '<span class="featured-badge">Featured</span>' : ''}
      </div>
      <div class="product-body">
        <div class="product-category">${escapeHtml(p.category || 'Product')}</div>
        <h3>${escapeHtml(p.name)}</h3>
        <p>${escapeHtml(p.description || '')}</p>
        <div class="product-specs">${(p.specs||[]).map(s=>`<span>${escapeHtml(s)}</span>`).join('')}</div>
        <div class="product-actions">
          <a class="primary" href="contact.html">Request Quote</a>
          <a class="secondary" href="contact.html">Enquire</a>
        </div>
      </div>
    </article>
  `).join('');
  empty.style.display = filtered.length ? 'none' : 'block';
}

document.addEventListener('DOMContentLoaded', ()=>{
  const s = document.getElementById('productSearch');
  if(s) s.addEventListener('input', renderProducts);
  renderProducts();
});
