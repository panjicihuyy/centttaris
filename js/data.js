/* Data: koneksi Supabase, data demo, state keranjang, toast */
// data
const live=window.CFG?.SUPABASE_URL&&window.CFG?.SUPABASE_ANON_KEY;
const db=live?supabase.createClient(CFG.SUPABASE_URL,CFG.SUPABASE_ANON_KEY):null;
const demo=[{id:1,name:'ThinkPad X1 Carbon',category:'Laptop',brand:'Lenovo',price:24500000,stock:12},{id:2,name:'MacBook Air M3',category:'Laptop',brand:'Apple',price:19900000,stock:4},{id:3,name:'Monitor 27" 4K',category:'Monitor',brand:'Dell',price:5200000,stock:20},{id:4,name:'Mouse Wireless MX',category:'Aksesoris',brand:'Logitech',price:1250000,stock:3},{id:5,name:'Printer LaserJet Pro',category:'Printer',brand:'HP',price:3750000,stock:9}];
const demoNews=[{type:'promo',title:'Diskon Laptop Akhir Tahun',body:'Potongan spesial untuk pembelian laptop bulan ini.'},{type:'berita',title:'Gudang baru lebih rapi',body:'Stok kini tercatat real-time agar pesanan lebih akurat.'}];
let P=[],cart=(()=>{try{return JSON.parse(localStorage.getItem('cart')||'{}')}catch{return{}}})(),cat='Semua';
const save=()=>{try{localStorage.setItem('cart',JSON.stringify(cart))}catch{}};
const toast=m=>{const t=$('#toast');t.textContent=m;gsap.fromTo(t,{yPercent:0},{yPercent:-240,duration:.4,ease:'back.out(2)'});gsap.to(t,{yPercent:0,delay:2.2,duration:.4})};

// gambar & deskripsi produk (dicocokkan lewat nama; foto http/img/ dari database dipakai lebih dulu)
const IMG=[['thinkpad','img/thinkpad.jpg','Laptop bisnis tipis dan ringan dengan keyboard legendaris, siap rapat video seharian.'],['macbook','img/macbook.jpg','Layar tajam, performa efisien, dan baterai awet untuk kerja maupun kuliah.'],['monitor','img/monitor.jpg','Layar 27 inci 4K dengan warna akurat, nyaman untuk desain dan kerja panjang.'],['mouse','img/mouse.jpg','Mouse ergonomis dengan scroll presisi dan tombol yang bisa diatur sesuai kebiasaan.'],['printer','img/printer.jpg','Printer laser cepat dan hemat untuk kebutuhan cetak kantor sehari-hari.']];
const info=p=>{const n=(p.name||'').toLowerCase(),f=IMG.find(x=>n.includes(x[0]));return{img:/^(https?:|img\/)/.test(p.photo||'')?p.photo:(f?f[1]:null),desc:f?f[2]:'Barang elektronik pilihan CENTTTARIS dengan stok yang tercatat jujur.'}};
