// accueil : blocs qui montent, montants qui comptent, carte « il te reste » qui suit la lecture
(()=>{const hero=document.querySelector('.h-card');if(!hero||matchMedia('(prefers-reduced-motion:reduce)').matches||!('IntersectionObserver' in window))return;
const fr=!document.documentElement.lang.startsWith('en'),nl=document.documentElement.lang==='nl',money=v=>nl?'€ '+v.toFixed(2).replace('.',','):fr?v.toFixed(2).replace('.',',')+' €':'€'+v.toFixed(2),whole=v=>nl?'€ '+Math.round(v):fr?Math.round(v)+' €':'€'+Math.round(v);
const els=[...document.querySelectorAll('main h2,main .card,.shots>*,.mini,.faq details,.end>*')];
els.forEach(e=>{e.classList.remove('reveal','words');e.classList.add('sx')});
const count=el=>{const big=el.querySelector('.big-num');if(!big)return;big.classList.remove('count');const txt=big.dataset.txt??=big.textContent,m=txt.match(/^\s*€?\s*(\d+(?:[.,]\d+)?)\s*€?\s*$/);if(!m)return;
 const end=+m[1].replace(',','.'),dec=/[.,]/.test(m[1]),a=performance.now(),f=n=>{const p=Math.max(0,Math.min(1,(n-a)/1300));big.textContent=p<1?(dec?money:whole)(end*p):txt;if(p<1)requestAnimationFrame(f)};requestAnimationFrame(f)};
const io=new IntersectionObserver(es=>es.forEach(x=>{const t=x.target;if(x.isIntersecting){if(!t.classList.contains('go')){t.classList.add('go');count(t)}}else if(x.boundingClientRect.top>0)t.classList.remove('go')}),{threshold:.15});
els.forEach(e=>io.observe(e));
const c=document.createElement('div');c.id='follow';c.setAttribute('aria-hidden','true');c.innerHTML='<small></small><strong></strong><span><i></i></span>';c.firstChild.textContent=hero.querySelector('small').textContent;document.body.append(c);
const foot=document.querySelector('footer'),scr=()=>{const start=innerHeight*.75,stop=foot.offsetTop-innerHeight,p=Math.min(1,Math.max(0,(scrollY-start)/(stop-start))),x=70-44.8*p;
 c.children[1].textContent=money(x);c.querySelector('i').style.width=x/70*100+'%';c.classList.toggle('on',scrollY>start&&foot.getBoundingClientRect().top>innerHeight-60)};
addEventListener('scroll',scr,{passive:true});addEventListener('resize',scr);scr()})();
const h=document.querySelector('header');
const onScroll=()=>h.classList.toggle('scrolled',scrollY>30);addEventListener('scroll',onScroll,{passive:true});onScroll();
document.querySelectorAll('.words').forEach(el=>{el.setAttribute('aria-label',el.textContent);el.innerHTML=el.textContent.split(' ').map((w,i)=>`<i aria-hidden="true" style="--d:${i*0.05}s">${w}</i>`).join(' ')});
const show=el=>{el.classList.add('in');setTimeout(()=>el.classList.add('done'),1600)};
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){show(e.target);io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal,.words').forEach(el=>{if(el.getBoundingClientRect().top<innerHeight){void el.offsetWidth;show(el)}else io.observe(el)});
const rot=document.querySelector('.rotor');
if(rot&&!matchMedia('(prefers-reduced-motion:reduce)').matches){const s=[...rot.children];let i=0;
 setInterval(()=>{i=(i+1)%s.length;s.forEach(x=>x.style.transform=`translateY(-${i*100}%)`)},2200)}
const shots=document.querySelector('.shots');
document.querySelectorAll('.arrows button').forEach(b=>b.onclick=()=>shots.scrollBy({left:+b.dataset.dir*284,behavior:'smooth'}));
document.querySelectorAll('.menu a').forEach(a=>a.onclick=()=>a.closest('details').open=false);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
document.querySelectorAll('.cairn').forEach(c=>{c.onclick=()=>{c.classList.remove('jump');void c.offsetWidth;c.classList.add('jump')};c.addEventListener('animationend',e=>{if(e.animationName==='jump')c.classList.remove('jump')})});
if(!still)addEventListener('pointermove',e=>document.querySelectorAll('.cairn').forEach(c=>{const r=c.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/4,d=Math.hypot(x,y)||1;c.querySelector('.eyes').style.transform=`translate(${x/d*6}px,${y/d*4}px)`}),{passive:true});
const navs=[...document.querySelectorAll('.links a')];
const spy=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)navs.forEach(a=>a.classList.toggle('on',a.hash==='#'+e.target.id));else navs.forEach(a=>{if(a.hash==='#'+e.target.id)a.classList.remove('on')})}),{rootMargin:'-45% 0px -50% 0px'});
document.querySelectorAll('section[id]').forEach(s=>spy.observe(s));
document.querySelectorAll('.count').forEach(el=>{const txt=el.textContent,m=txt.match(/\d+([.,])\d+/);if(!m||still)return;const end=+m[0].replace(',','.');
 new IntersectionObserver(([e],o)=>{if(!e.isIntersecting)return;o.disconnect();let i=0;const t=setInterval(()=>{i++;el.textContent=txt.replace(m[0],(70-(70-end)*(i/30)).toFixed(2).replace('.',m[1]));if(i>=30)clearInterval(t)},35)},{threshold:.6}).observe(el)});
const cw=document.getElementById('c-week');
if(cw){const cp=document.getElementById('c-people'),us=document.documentElement.lang.startsWith('en'),f=n=>us?'$'+Math.round(n).toLocaleString('en-US'):Math.round(n).toLocaleString(document.documentElement.lang.startsWith('es')?'es-ES':document.documentElement.lang.startsWith('de')?'de-DE':'fr-FR')+' €',set=(i,v)=>document.getElementById(i).textContent=v;
 const run=()=>{const w=Math.max(0,+cw.value||0),p=Math.max(1,+cp.value||1);set('c-month',f(w*52/12));set('c-per',f(w/p));set('c-year',f(w*52))};cw.oninput=cp.oninput=run;run()}
const left=document.getElementById('left');
if(left&&!still){const txt=left.textContent,show=v=>left.textContent=txt.replace(/25([.,])20/,(m,sep)=>v.toFixed(2).replace('.',sep));show(70);let a;
 const step=now=>{a??=now;const p=Math.min(1,Math.max(0,(now-a-1200)/1600));show(70-44.8*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}

(()=>{const m=document.querySelector('.langs');if(!m)return;document.addEventListener('click',e=>{if(!m.contains(e.target))m.open=false});document.addEventListener('keydown',e=>{if(e.key==='Escape')m.open=false})})();
