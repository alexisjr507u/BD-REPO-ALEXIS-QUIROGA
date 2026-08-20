
const pages=[...document.querySelectorAll('.page')];
const toc=document.getElementById('toc');
const search=document.getElementById('search');
const noResults=document.getElementById('noResults');
const progressBar=document.getElementById('progressBar');
const progressText=document.getElementById('progressText');

pages.forEach((p,i)=>{
  const b=document.createElement('button');
  b.className='toc-item';
  b.textContent=`${String(i+1).padStart(2,'0')}  Página ${i+1}`;
  b.dataset.target=p.id;
  b.onclick=()=>document.getElementById(p.id).scrollIntoView({behavior:'smooth',block:'start'});
  toc.appendChild(b);
});

document.querySelectorAll('.page-nav button').forEach(btn=>{
  btn.onclick=()=>{ if(!btn.disabled) document.getElementById(btn.dataset.target)?.scrollIntoView({behavior:'smooth',block:'start'}); };
});

const obs=new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      document.querySelectorAll('.toc-item').forEach(x=>x.classList.remove('active'));
      const active=document.querySelector(`.toc-item[data-target="${e.target.id}"]`);
      active?.classList.add('active');
      const n=Number(e.target.dataset.page);
      const pct=Math.round((n/pages.length)*100);
      progressBar.style.width=pct+'%'; progressText.textContent=pct+'%';
    }
  });
},{rootMargin:'-20% 0px -70% 0px'});
pages.forEach(p=>obs.observe(p));

search.addEventListener('input',()=>{
  const q=search.value.trim().toLowerCase();
  let count=0;
  pages.forEach(p=>{
    const match=!q || p.textContent.toLowerCase().includes(q);
    p.style.display=match?'block':'none';
    const item=document.querySelector(`.toc-item[data-target="${p.id}"]`);
    if(item) item.style.display=match?'block':'none';
    if(match) count++;
  });
  noResults.hidden=count!==0;
});

document.getElementById('themeBtn').onclick=()=>{
  document.body.classList.toggle('light');
  document.getElementById('themeBtn').textContent=document.body.classList.contains('light')?'☀':'☾';
};
let fontSize=16;
document.getElementById('fontPlus').onclick=()=>{fontSize=Math.min(21,fontSize+1);document.querySelector('.main').style.fontSize=fontSize+'px'};
document.getElementById('fontMinus').onclick=()=>{fontSize=Math.max(13,fontSize-1);document.querySelector('.main').style.fontSize=fontSize+'px'};

const topBtn=document.getElementById('topBtn');
window.addEventListener('scroll',()=>topBtn.style.display=scrollY>500?'block':'none');
topBtn.onclick=()=>scrollTo({top:0,behavior:'smooth'});
