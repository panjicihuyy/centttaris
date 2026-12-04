/* Sorotan scroll 3D, parallax kartu, dan penampil 3D produk */
let scTl=null;
function buildShowcase(){
  const sec=$('#sorot'),list=P.filter(p=>info(p).img&&p.stock>0).slice(0,6);
  if(scTl){scTl.scrollTrigger?.kill(true);scTl.kill();scTl=null}
  if(R||list.length<2){sec.style.display='none';return}
  sec.style.display='';
  $('#scSlides').innerHTML=list.map(p=>`<div class="sc-slide"><div class="sc-copy"><span class="tag">${esc(p.category)}${p.brand?' · '+esc(p.brand):''}</span><h3>${esc(p.name)}</h3><p>${esc(info(p).desc)}</p><div class="price">${rp(p.price)}</div><button class="btn" data-sc="${p.id}">+ Keranjang</button> <button class="btn w" data-view="${p.id}" style="font-size:1.1rem">Lihat 3D</button></div><div class="sc-view"><div class="sc-img"><img src="${esc(info(p).img)}" alt="${esc(p.name)}"></div></div></div>`).join('');
  $('#scTot').textContent=list.length;
  document.querySelectorAll('[data-sc]').forEach(b=>b.onclick=()=>add(+b.dataset.sc));
  document.querySelectorAll('#scSlides [data-view]').forEach(b=>b.onclick=()=>openViewer(+b.dataset.view));
  const S=gsap.utils.toArray('.sc-slide'),n=S.length;
  gsap.set('.sc-img',{transformPerspective:1200});gsap.set(S,{autoAlpha:0});gsap.set(S[0],{autoAlpha:1});
  const tl=gsap.timeline({defaults:{ease:'power2.inOut'},scrollTrigger:{trigger:sec,start:'top top',end:()=>'+='+innerHeight*n*.85,pin:true,scrub:.7,anticipatePin:1,onUpdate:s=>{$('#scNo').textContent=Math.min(n,Math.floor(s.progress*n)+1)}}});
  S.forEach((s,i)=>{
    const im=s.querySelector('.sc-img'),cp=s.querySelector('.sc-copy');
    if(i)tl.set(s,{autoAlpha:1},i-.45).fromTo(im,{rotateY:-80,x:'45%',scale:.55,opacity:0},{rotateY:0,x:0,scale:1,opacity:1,duration:.45},i-.45).fromTo(cp,{x:-90,opacity:0},{x:0,opacity:1,duration:.4},i-.35);
    tl.to(im,{rotateY:-9,rotateX:4,duration:.5,ease:'none'},i);
    if(i<n-1)tl.to(im,{rotateY:85,x:'-45%',scale:.55,opacity:0,duration:.4},i+.55).to(cp,{x:90,opacity:0,duration:.3},i+.55).set(s,{autoAlpha:0},i+.96);
  });
  tl.to('.speed2',{rotate:40,duration:n,ease:'none'},0);
  scTl=tl;
}
function parallaxCards(){
  if(R)return;
  document.querySelectorAll('.card .im img').forEach(im=>gsap.fromTo(im,{yPercent:-9,scale:1.18},{yPercent:9,ease:'none',scrollTrigger:{trigger:im.closest('.card'),start:'top bottom',end:'bottom top',scrub:true}}));
}

// penampil 3D: arahkan kursor untuk memiringkan, seret untuk memutar, gulir untuk zoom
const vw=$('#viewer'),vs=$('#vStage'),vc=$('#vCard');let vP=null,vd=null,yaw=0,pit=0,zoom=1;
const rx=gsap.quickTo(vc,'rotateX',{duration:.5,ease:'power3'}),ry=gsap.quickTo(vc,'rotateY',{duration:.5,ease:'power3'}),sz=gsap.quickTo(vc,'scale',{duration:.4});
function openViewer(id){
  const p=P.find(x=>x.id==id);if(!p)return;vP=p;const i=info(p);
  $('#vImg').src=i.img||'';$('#vImg').style.display=i.img?'block':'none';
  $('#vTag').textContent=p.category+(p.brand?' · '+p.brand:'');$('#vName').textContent=p.name;$('#vDesc').textContent=i.desc;
  $('#vPrice').textContent=rp(p.price);$('#vStock').textContent=p.stock>0?'Stok '+p.stock:'Habis';$('#vBuy').disabled=p.stock<1;
  yaw=pit=0;zoom=1;gsap.set(vc,{rotateX:0,rotateY:0,scale:1});vw.classList.add('on');lenis.stop();
  gsap.fromTo('.v-box',{y:80,rotate:-3,opacity:0},{y:0,rotate:0,opacity:1,duration:.5,ease:'back.out(1.5)'});
  gsap.fromTo(vc,{rotateY:-70,scale:.6},{rotateY:0,scale:1,duration:.9,ease:'elastic.out(1,.6)'});
}
function closeViewer(){vw.classList.remove('on');lenis.start()}
vs.addEventListener('pointermove',e=>{
  const r=vs.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
  if(vd){yaw=gsap.utils.clamp(-50,50,yaw+(e.clientX-vd.x)*.35);pit=gsap.utils.clamp(-30,30,pit-(e.clientY-vd.y)*.25);vd={x:e.clientX,y:e.clientY};ry(yaw);rx(pit)}
  else{ry(yaw+x*24);rx(pit-y*20)}
  vc.style.setProperty('--gx',(x+.5)*100+'%');vc.style.setProperty('--gy',(y+.5)*100+'%');
});
vs.addEventListener('pointerdown',e=>{vd={x:e.clientX,y:e.clientY};vs.setPointerCapture(e.pointerId)});
vs.addEventListener('pointerup',()=>{vd=null;yaw=pit=0;ry(0);rx(0)});
vs.addEventListener('pointerleave',()=>{if(!vd){ry(yaw);rx(pit)}});
vs.addEventListener('wheel',e=>{e.preventDefault();zoom=gsap.utils.clamp(.8,1.8,zoom-e.deltaY*.001);sz(zoom)},{passive:false});
$('#vClose').onclick=closeViewer;vw.onclick=e=>{if(e.target===vw)closeViewer()};
addEventListener('keydown',e=>{if(e.key==='Escape'&&vw.classList.contains('on'))closeViewer()});
$('#vBuy').onclick=()=>{if(vP)add(vP.id)};
