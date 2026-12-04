/* Inti: helper, scroll halus (Lenis), progres scroll, judul per kata */
gsap.registerPlugin(ScrollTrigger);
const $=q=>document.querySelector(q), R=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rp=n=>'Rp '+Number(n).toLocaleString('id-ID'), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const lenis=new Lenis({lerp:.09}); lenis.on('scroll',ScrollTrigger.update); gsap.ticker.add(t=>lenis.raf(t*1000)); gsap.ticker.lagSmoothing(0);
document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();lenis.scrollTo(a.getAttribute('href'),{offset:-70})}));

// progres scroll
ScrollTrigger.create({trigger:document.body,start:0,end:'max',onUpdate:s=>{gsap.set('#bar',{scaleX:s.progress});$('#pct').textContent=Math.round(s.progress*100)+'%'}});
// judul muncul per kata
document.querySelectorAll('[data-split]').forEach((h,k)=>{
  h.innerHTML=h.textContent.split(' ').map(w=>`<span class="wd"><i>${esc(w)}</i></span>`).join(' ');
  if(!R) gsap.from(h.querySelectorAll('i'),{yPercent:120,rotate:6,stagger:.09,duration:.8,ease:'power4.out',delay:k?0:.2,scrollTrigger:k?{trigger:h,start:'top 85%'}:null});
});
const reveal=(sel,trig)=>{if(R)return;gsap.from(sel,{y:70,opacity:0,rotate:-2,stagger:.1,duration:.8,ease:'back.out(1.4)',scrollTrigger:{trigger:trig,start:'top 82%'}})};
