/* Titik mulai: animasi pembuka lalu muat data */
reveal('[data-in]','.chap');
if(!R) gsap.from('.pnl',{scale:.6,rotate:-8,opacity:0,stagger:.15,duration:.9,ease:'elastic.out(1,.6)',delay:.5});
load();
