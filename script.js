// Menú móvil
const menu = document.getElementById('menu');
document.getElementById('burger').addEventListener('click', () => menu.classList.toggle('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => menu.classList.remove('open')));

// Aparición al hacer scroll
const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('on'); io.unobserve(e.target); } }), { threshold: .15 });
document.querySelectorAll('.rv').forEach(el => io.observe(el));
// Seguro: si algo falla, mostrar todo tras 2.5 s
setTimeout(() => document.querySelectorAll('.rv').forEach(el => el.classList.add('on')), 2500);

// Año del footer
document.getElementById('y').textContent = new Date().getFullYear();

// Formulario -> WhatsApp (sitio estático, sin backend)
const WHATSAPP = '573006329363'; // número de contacto con indicativo, sin +
document.getElementById('form').addEventListener('submit', e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const txt = `Hola Combat Nation, soy ${f.get('nombre')} (${f.get('tel')}). Quiero una clase de prueba de ${f.get('disciplina')}. ${f.get('msg') || ''}`;
  window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(txt)}`, '_blank');
});

// Galería: ampliar foto al hacer clic
const figs=[...document.querySelectorAll('.galeria figure')];
const lb=document.getElementById('lb');
if(lb&&figs.length){
  const lbImg=lb.querySelector('img'), lbCap=lb.querySelector('.lb-c'); let cur=0;
  const show=i=>{cur=(i+figs.length)%figs.length;const im=figs[cur].querySelector('img');lbImg.src=im.src;lbImg.alt=im.alt;lbCap.textContent=im.alt;lb.hidden=false;document.body.style.overflow='hidden';};
  const hide=()=>{lb.hidden=true;document.body.style.overflow='';};
  figs.forEach((f,i)=>f.addEventListener('click',()=>show(i)));
  lb.querySelector('.lb-x').addEventListener('click',hide);
  lb.querySelector('.lb-p').addEventListener('click',()=>show(cur-1));
  lb.querySelector('.lb-n').addEventListener('click',()=>show(cur+1));
  lb.addEventListener('click',e=>{if(e.target===lb)hide();});
  document.addEventListener('keydown',e=>{if(lb.hidden)return;if(e.key==='Escape')hide();if(e.key==='ArrowLeft')show(cur-1);if(e.key==='ArrowRight')show(cur+1);});
}
