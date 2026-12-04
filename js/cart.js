/* Keranjang & checkout */
function add(id){const p=P.find(x=>x.id==id);if(!p)return;if((cart[id]||0)>=p.stock)return toast('Stok tidak cukup!');cart[id]=(cart[id]||0)+1;save();drawCart();toast('Masuk keranjang! ドン!')}
function drawCart(){
  const rows=Object.entries(cart).map(([id,q])=>({p:P.find(x=>x.id==id),q})).filter(r=>r.p);
  $('#cnt').textContent=rows.reduce((a,r)=>a+r.q,0);$('#total').textContent=rp(rows.reduce((a,r)=>a+r.p.price*r.q,0));
  $('#items').innerHTML=rows.map(r=>`<div class="it"><b>${esc(r.p.name)}<br><small>${rp(r.p.price)}</small></b><span class="q"><button data-m="${r.p.id}">−</button> ${r.q} <button data-p="${r.p.id}">+</button></span></div>`).join('')||'<p class="empty">Keranjang masih kosong.</p>';
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const i=b.dataset.m;if(--cart[i]<=0)delete cart[i];save();drawCart()});
  document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>add(+b.dataset.p));
}
const openC=o=>{gsap.to('#cart',{x:o?'0%':'105%',duration:.5,ease:'expo.out'});gsap.to('#veil',{opacity:o?1:0,duration:.3});$('#veil').style.pointerEvents=o?'auto':'none';o?lenis.stop():lenis.start()};
$('#openCart').onclick=()=>openC(true);$('#closeCart').onclick=$('#veil').onclick=()=>openC(false);
$('#co').onsubmit=async e=>{e.preventDefault();const items=Object.entries(cart).map(([id,qty])=>({id:+id,qty}));if(!items.length)return toast('Keranjang kosong!');
  const f=new FormData(e.target),b=$('#buy');b.disabled=true;b.textContent='Memproses…';
  try{let id='DEMO';if(db){const r=await db.rpc('place_order',{p_name:f.get('name'),p_phone:f.get('phone'),p_address:f.get('address'),p_note:f.get('note'),p_items:items});if(r.error)throw r.error;id=r.data}
    cart={};save();e.target.reset();openC(false);toast('Pesanan #'+id+' diterima! ドーン!');await load()}
  catch(err){toast(String(err.message||'Gagal checkout').slice(0,60))}b.disabled=false;b.textContent='Checkout'};
