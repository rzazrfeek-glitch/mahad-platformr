const $=s=>document.querySelector(s);
const menu=$('#menu'),nav=$('#navlinks');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
window.addEventListener('scroll',()=>{const d=document.documentElement;$('#progress').style.width=(d.scrollTop/(d.scrollHeight-d.clientHeight)*100)+'%';});
const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');io.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>io.observe(el));
const countIO=new IntersectionObserver(entries=>entries.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,target=+el.dataset.count,start=performance.now(),duration=1400;function tick(t){const p=Math.min((t-start)/duration,1);el.textContent=Math.floor(target*(1-Math.pow(1-p,3))).toLocaleString('en-US')+(target===96?'':'');if(p<1)requestAnimationFrame(tick)}requestAnimationFrame(tick);countIO.unobserve(el)}),{threshold:.7});
document.querySelectorAll('[data-count]').forEach(e=>countIO.observe(e));
async function send(url,data){const r=await fetch(url,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});return r.json()}
$('#registerForm').addEventListener('submit',async e=>{e.preventDefault();const f=new FormData(e.currentTarget),data=Object.fromEntries(f);const out=$('#formResult');out.textContent='جارٍ إرسال طلبك...';try{const r=await send('/api/register',data);out.textContent=r.ok?`تم استلام طلبك. رقم المتابعة: ${r.ref}`:r.message;}catch{out.textContent='تعذر الاتصال. تحقق من نشر الموقع وإعداد قاعدة البيانات.'}});
$('#contactForm').addEventListener('submit',async e=>{e.preventDefault();const data=Object.fromEntries(new FormData(e.currentTarget));const out=$('#contactResult');out.textContent='جارٍ الإرسال...';try{const r=await send('/api/contact',data);out.textContent=r.message}catch{out.textContent='تعذر الإرسال حالياً.'}});
