const menu=document.querySelector('.menu-btn'),links=document.querySelector('.nav-links');
if(menu)menu.addEventListener('click',()=>links.classList.toggle('open'));
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)e.target.classList.add('visible')}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
document.querySelectorAll('[data-count]').forEach(el=>{let done=false;const ob=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting&&!done){done=true;const end=+el.dataset.count,dur=1300,start=performance.now();function tick(t){const p=Math.min(1,(t-start)/dur);el.textContent=Math.floor(end*(1-Math.pow(1-p,3)))+(el.dataset.suffix||'');if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick)}}));ob.observe(el)});
window.addEventListener('scroll',()=>{const h=document.querySelector('.hero');if(h)h.style.backgroundPosition=`center ${window.scrollY*.18}px`},{passive:true});
const form=document.querySelector('#quoteForm');if(form)form.addEventListener('submit',e=>{e.preventDefault();const b=form.querySelector('button');b.textContent='Request prepared ✓';b.disabled=true;setTimeout(()=>{b.textContent='Send enquiry';b.disabled=false;form.reset()},2600)});


// WORKING inspection request storage for Admin Panel
document.addEventListener('DOMContentLoaded', function () {
  const form = document.getElementById('inspectionForm');
  if (!form) return;

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    const request = {
      id: Date.now(),
      createdAt: new Date().toISOString(),
      name: (document.getElementById('name')?.value || '').trim(),
      company: (document.getElementById('company')?.value || '').trim(),
      email: (document.getElementById('email')?.value || '').trim(),
      phone: (document.getElementById('phone')?.value || '').trim(),
      service: document.getElementById('service')?.value || 'NDT Inspection',
      requirement: (document.getElementById('requirement')?.value || '').trim(),
      status: 'New'
    };

    try {
      const requests = JSON.parse(localStorage.getItem('mmInspectionRequests') || '[]');
      requests.unshift(request);
      localStorage.setItem('mmInspectionRequests', JSON.stringify(requests));

      const message = document.getElementById('formMessage');
      if (message) {
        message.textContent = 'Request submitted successfully. You can now view it in the Admin Panel.';
        message.style.display = 'block';
      }

      form.reset();
    } catch (err) {
      console.error('Could not save inspection request:', err);
      const message = document.getElementById('formMessage');
      if (message) {
        message.textContent = 'Could not save the request. Please make sure the website is opened through localhost.';
        message.style.display = 'block';
      }
    }
  });
});


// ===== M&M Mini CMS: applies admin-managed text and images =====
(function(){
  const TEXT_KEY = 'mmCmsTexts';
  const IMAGE_KEY = 'mmCmsImages';

  function parse(key){
    try { return JSON.parse(localStorage.getItem(key) || '{}'); }
    catch { return {}; }
  }

  function applyCms(){
    const texts = parse(TEXT_KEY);
    const images = parse(IMAGE_KEY);

    document.querySelectorAll('[data-cms-text]').forEach(el => {
      const key = el.dataset.cmsText;
      if (Object.prototype.hasOwnProperty.call(texts, key)) {
        el.textContent = texts[key];
      }
    });

    document.querySelectorAll('img[data-cms-image]').forEach(el => {
      const key = el.dataset.cmsImage;
      if (images[key]) el.src = images[key];
    });

    document.querySelectorAll('[data-cms-bg]').forEach(el => {
      const key = el.dataset.cmsBg;
      if (images[key]) {
        // Preserve the dark overlay gradients while replacing just the background photo.
        el.style.backgroundImage =
          `linear-gradient(180deg,rgba(5,11,15,.26),rgba(5,11,15,.88) 80%,var(--bg)),url("${images[key]}")`;
        el.style.backgroundPosition = 'center';
        el.style.backgroundSize = 'cover';
        el.style.backgroundRepeat = 'no-repeat';
      }
    });
  }

  document.addEventListener('DOMContentLoaded', applyCms);
  window.addEventListener('storage', applyCms);
})();
