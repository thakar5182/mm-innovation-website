
// Unified Products renderer for the MAIN WEBSITE.
// Reads exactly the same product data managed by Admin > Products.
(function(){
  const PRODUCTS_KEY = 'mmProducts';

  const DEFAULT_PRODUCTS = [
    {
      id:101,
      name:'Industrial Inspection Kit',
      category:'Inspection Equipment',
      description:'Professional inspection support kit for field engineers and quality teams.',
      specs:['Portable','Industrial Grade','Field Ready'],
      image:'assets/facility.jpg',
      featured:true,
      visible:true,
      order:1
    },
    {
      id:102,
      name:'Load Testing Accessories',
      category:'Testing Equipment',
      description:'Accessories and support components for safe lifting and load-testing operations.',
      specs:['Heavy Duty','Safety Focused','Testing Support'],
      image:'assets/hero-rig.jpg',
      featured:false,
      visible:true,
      order:2
    },
    {
      id:103,
      name:'NDT Support Equipment',
      category:'NDT',
      description:'Industrial NDT support equipment for inspection, maintenance and QA workflows.',
      specs:['NDT Ready','Portable','QA/QC Use'],
      image:'assets/offshore.jpg',
      featured:true,
      visible:true,
      order:3
    }
  ];

  function esc(v=''){
    return String(v).replace(/[&<>"']/g,m=>({
      '&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'
    }[m]));
  }

  function getProducts(){
    try{
      const stored = JSON.parse(localStorage.getItem(PRODUCTS_KEY) || 'null');
      if(Array.isArray(stored)) return stored;
    }catch(e){}
    localStorage.setItem(PRODUCTS_KEY, JSON.stringify(DEFAULT_PRODUCTS));
    return DEFAULT_PRODUCTS;
  }

  function render(){
    const grid = document.getElementById('mainWebsiteProductGrid');
    const empty = document.getElementById('mainWebsiteProductsEmpty');
    if(!grid) return;

    const products = getProducts()
      .filter(p => p.visible !== false)
      .sort((a,b)=>(Number(a.order)||0)-(Number(b.order)||0));

    grid.innerHTML = products.map(p=>`
      <article class="main-product-card">
        <div class="main-product-image">
          <img src="${esc(p.image || 'assets/facility.jpg')}" alt="${esc(p.name || 'Product')}">
          ${p.featured ? '<span class="main-product-featured">Featured</span>' : ''}
        </div>
        <div class="main-product-body">
          <div class="main-product-category">${esc(p.category || 'Product')}</div>
          <h3>${esc(p.name || 'Product')}</h3>
          <p>${esc(p.description || '')}</p>
          <div class="main-product-specs">
            ${(p.specs || []).map(s=>`<span>${esc(s)}</span>`).join('')}
          </div>
          <a class="main-product-quote" href="#contact">Request Quote</a>
        </div>
      </article>
    `).join('');

    if(empty) empty.style.display = products.length ? 'none' : 'block';
  }

  document.addEventListener('DOMContentLoaded', render);
  window.addEventListener('storage', render);

  // Re-render after returning from admin in same tab/browser.
  window.addEventListener('focus', render);
})();
