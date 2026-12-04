/* Tampilan katalog: muat data, filter, kartu produk, kabar & promo */
async function load(){
  let news=demoNews;
  if(db){const a=await db.from('products').select('*').order('name');P=a.data||[];if(a.error)toast('Gagal memuat produk');
    const n=await db.from('announcements').select('*').order('created_at',{ascending:false}).limit(6);if(n.data?.length)news=n.data;}
  else P=demo;
  $('#news').innerHTML=news.map((n,i)=>`<div class="clip" data-in2 style="--r:${i%2?1.5:-1.5}deg"><span class="tag">${esc(n.type).toUpperCase()}</span><h3 style="font-size:1.8rem;margin:.3rem 0">${esc(n.title)}</h3><p>${esc(n.body)}</p></div>`).join('');
  reveal('[data-in2]','#news');
  drawFilters();drawGrid();drawCart();buildShowcase();
}
function drawFilters(){const cs=['Semua',...new Set(P.map(p=>p.category))];
  $('#filters').innerHTML=cs.map(c=>`<button class="chip ${c==cat?'on':''}" data-c="${esc(c)}">${esc(c)}</button>`).join('');
  document.querySelectorAll('.chip').forEach(b=>b.onclick=()=>{cat=b.dataset.c;drawFilters();drawGrid()})}
function drawGrid(){
  const list=P.filter(p=>cat=='Semua'||p.category==cat);
  $('#grid').innerHTML=list.map(p=>{const I=info(p).img,img=I?`<img src="${esc(I)}" alt="${esc(p.name)}" loading="lazy">`:esc(p.category[0]);
    return `<article class="card" data-in3><div class="im ${I?'':'dots'}" data-view="${p.id}" title="Lihat 3D" style="background-color:${['#ffe14d','#fff','#ffb3c0'][p.id%3]}">${img}</div>
    <div class="bd"><span class="tag">${esc(p.category)}${p.brand?' · '+esc(p.brand):''}</span><h3>${esc(p.name)}</h3><div class="price">${rp(p.price)}</div>
    <small>${p.stock>0?'Stok '+p.stock:'Habis'}</small><button class="btn w" style="margin-top:auto;font-size:1.05rem" data-view="${p.id}">Lihat 3D</button><button class="btn" style="font-size:1.15rem" data-add="${p.id}" ${p.stock>0?'':'disabled'}>+ Keranjang</button></div></article>`}).join('')||'<p class="empty">Belum ada barang.</p>';
  document.querySelectorAll('[data-add]').forEach(b=>b.onclick=()=>add(+b.dataset.add));
  document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>openViewer(+b.dataset.view));
  if(!R){ScrollTrigger.batch('[data-in3]',{start:'top 92%',onEnter:e=>gsap.fromTo(e,{y:60,opacity:0,rotate:-3},{y:0,opacity:1,rotate:0,stagger:.08,duration:.7,ease:'back.out(1.5)',overwrite:true})});gsap.set('[data-in3]',{opacity:0});
    document.querySelectorAll('.card').forEach(c=>{c.addEventListener('pointermove',e=>{const r=c.getBoundingClientRect();gsap.to(c,{rotateY:((e.clientX-r.left)/r.width-.5)*8,rotateX:-((e.clientY-r.top)/r.height-.5)*8,transformPerspective:700,duration:.3})});c.addEventListener('pointerleave',()=>gsap.to(c,{rotateX:0,rotateY:0,duration:.5}))});ScrollTrigger.refresh()}parallaxCards()}
