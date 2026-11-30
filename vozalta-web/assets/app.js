const d=document,R=matchMedia('(prefers-reduced-motion:reduce)').matches,$=s=>d.querySelector(s),$$=s=>[...d.querySelectorAll(s)];
d.documentElement.classList.add('js');
const it=$('#intro');let seen=R||!it;try{seen=seen||sessionStorage.vz;sessionStorage.vz=1}catch(e){}
if(!it||seen){it&&it.remove();d.body.classList.add('go')}else{setTimeout(()=>it.classList.add('out'),1400);setTimeout(()=>{d.body.classList.add('go');it.remove()},1900)}
$$('[data-split]').forEach(h=>{let i=0;h.innerHTML=h.textContent.split(' ').map(w=>`<span class="w"><span style="--i:${i++}">${w}</span></span>`).join(' ')});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});const ob=()=>$$('.rv:not(.in)').forEach(e=>io.observe(e));ob();
const bg=$('#bg');bg.onclick=()=>{const o=d.body.classList.toggle('mo');bg.setAttribute('aria-expanded',o)};$$('nav a').forEach(a=>a.onclick=()=>{d.body.classList.remove('mo');bg.setAttribute('aria-expanded',false)});
$$('.card').forEach(c=>c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();c.style.setProperty('--x',e.clientX-r.left+'px');c.style.setProperty('--y',e.clientY-r.top+'px')}));
const cv=$('#wave');
if(cv){const cx=cv.getContext('2d'),box=cv.parentElement;let W,H,N,px=-1,t=0,vis=true;
function rs(){const r=cv.getBoundingClientRect(),p=Math.min(devicePixelRatio||1,2);W=r.width;H=r.height;cv.width=W*p;cv.height=H*p;cx.setTransform(p,0,0,p,0,0);N=Math.floor(W/(W<600?13:17))}
function draw(){t+=.016;cx.clearRect(0,0,W,H);const g=cx.createLinearGradient(0,0,W,0);g.addColorStop(0,'#E32E00');g.addColorStop(1,'#DC2B43');cx.fillStyle=g;
const s=W/N,sc=scrollY/innerHeight,a=W*(.5+.45*Math.sin(t*.55));
for(let i=0;i<N;i++){const x=i*s+s/2;let h=.3+.2*Math.sin(t*1.3+i*.32)+.12*Math.sin(t*2.1+i*.7+sc*5),q=(x-a)/(W*.12);h+=.22*Math.exp(-q*q);
if(px>=0){q=(x-px)/(W*.15);h+=.5*Math.exp(-q*q)}
h=Math.max(.05,Math.min(1,h))*H*.94;cx.beginPath();(cx.roundRect||cx.rect).call(cx,x-s*.28,H-h,s*.56,h,s*.28);cx.fill()}
if(!R&&vis)requestAnimationFrame(draw)}
rs();addEventListener('resize',rs);draw();
box.addEventListener('pointermove',e=>px=e.clientX-cv.getBoundingClientRect().left);box.addEventListener('pointerleave',()=>px=-1);box.addEventListener('pointerup',()=>px=-1);
new IntersectionObserver(e=>{const v=e[0].isIntersecting;if(v&&!vis&&!R){vis=true;draw()}vis=v}).observe(box)}
const B=$('#bars');
if(B){const D={a:[40,62,55,78,70,88,64,92,81,74,95,86],b:[22,35,48,44,67,82,91,76,63,58,49,37],c:[30,34,41,52,58,66,72,79,85,90,93,97]},
C={a:'Ejemplo ilustrativo: intención de compra por segmento de público.',b:'Ejemplo ilustrativo: volumen de conversación en las últimas 12 semanas.',c:'Ejemplo ilustrativo: proyección de adopción de un producto nuevo.'};
D.a.forEach((_,i)=>B.insertAdjacentHTML('beforeend',`<b style="--i:${i}"></b>`));
const set=k=>{$$('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.k==k));$$('#bars b').forEach((b,i)=>b.style.height=D[k][i]+'%');$('#cap').textContent=C[k]};
$$('.tabs button').forEach(b=>b.onclick=()=>set(b.dataset.k));
new IntersectionObserver((e,o)=>{if(e[0].isIntersecting){set('a');o.disconnect()}},{threshold:.3}).observe(B)}
const S=$('#steps'),st=$$('.st');
function sc(){const h=d.documentElement.scrollHeight-innerHeight;$('#bar').style.transform=`scaleX(${h>0?scrollY/h:0})`;
if(S){const r=S.getBoundingClientRect();S.style.setProperty('--p',Math.min(1,Math.max(0,(innerHeight*.6-r.top)/r.height)));st.forEach(s=>s.classList.toggle('on',s.getBoundingClientRect().top<innerHeight*.62))}}
addEventListener('scroll',sc,{passive:true});sc();
const F=$('#f');
if(F)F.onsubmit=e=>{e.preventDefault();const MAIL='info@vozalta.es';/* CAMBIAR si el correo real es otro */
location.href=`mailto:${MAIL}?subject=${encodeURIComponent('Solicitud de propuesta · '+$('#n').value)}&body=${encodeURIComponent($('#m').value+'\n\nTipo: '+$('#t').value+'\nContacto: '+$('#e').value)}`};
/* BLOG: lee blog/posts.json y blog/posts/*.md */
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),fd=s=>new Date(s+'T12:00:00').toLocaleDateString('es-ES',{day:'numeric',month:'long',year:'numeric'});
const L=$('#posts');
if(L)fetch('blog/posts.json').then(r=>r.json()).then(p=>{p.sort((a,b)=>b.fecha.localeCompare(a.fecha));
L.innerHTML=p.slice(0,+L.dataset.n||99).map((x,i)=>`<a class="post rv" style="--d:${i}" href="articulo.html?p=${esc(x.slug)}"><time datetime="${esc(x.fecha)}">${fd(x.fecha)}</time><h3>${esc(x.titulo)}</h3><p>${esc(x.resumen)}</p><span>Leer artículo</span></a>`).join('')||'<p>Pronto publicaremos nuestros primeros artículos.</p>';ob()}).catch(()=>L.innerHTML='<p>No se han podido cargar los artículos.</p>');
const A=$('#art');
if(A){const s=new URLSearchParams(location.search).get('p')||'';
if(!/^[a-z0-9-]+$/.test(s))A.textContent='Artículo no encontrado.';
else Promise.all([fetch('blog/posts.json').then(r=>r.json()),fetch('blog/posts/'+s+'.md').then(r=>{if(!r.ok)throw 0;return r.text()})]).then(([p,md])=>{const m=p.find(x=>x.slug==s)||{};d.title=(m.titulo||'Artículo')+' · Vozalta Comms.';$('#at').textContent=m.titulo||'';$('#ad').textContent=m.fecha?fd(m.fecha):'';A.innerHTML=marked.parse(md)}).catch(()=>A.textContent='Artículo no encontrado.')}
