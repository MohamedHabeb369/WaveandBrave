(() => {
 const menuButton=document.querySelector('.menu-toggle');
 const nav=document.querySelector('.nav');
 if(menuButton&&nav){
  menuButton.addEventListener('click',()=>{
   const open=nav.classList.toggle('open');
   menuButton.setAttribute('aria-expanded',String(open));
   menuButton.textContent=open?'×':'☰';
  });
  nav.querySelectorAll('a').forEach(link=>link.addEventListener('click',()=>{
   nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');menuButton.textContent='☰';
  }));
 }
 const year=document.getElementById('year');
 if(year)year.textContent=new Date().getFullYear();
 const video=document.querySelector('.hero-video');
 if(video){
  const attempt=()=>{const p=video.play();if(p&&typeof p.catch==='function')p.catch(()=>{});};
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)attempt();});
  window.addEventListener('pageshow',attempt);
 }

 // Accessible, autoplaying image showcase carousel with swipe support
 const slider=document.querySelector('.showcase-slider');
 if(slider){
  const track=slider.querySelector('.slider-track');
  const slides=[...slider.querySelectorAll('.showcase-slide')];
  const dots=[...slider.querySelectorAll('.slider-dots button')];
  const count=slider.querySelector('.slider-count');
  const prev=slider.querySelector('.slide-prev');
  const next=slider.querySelector('.slide-next');
  let index=0,timer=null,startX=0,deltaX=0;
  const show=(n)=>{
   index=(n+slides.length)%slides.length;
   track.style.transform='translate3d(-'+(index*100)+'%,0,0)';
   slides.forEach((s,i)=>s.classList.toggle('is-active',i===index));
   dots.forEach((d,i)=>{d.classList.toggle('is-active',i===index);d.setAttribute('aria-pressed',String(i===index));});
   if(count)count.innerHTML=String(index+1).padStart(2,'0')+' <i>/</i> '+String(slides.length).padStart(2,'0');
  };
  const stop=()=>{if(timer)window.clearInterval(timer);timer=null;};
  const start=()=>{stop();if(!document.hidden&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches)timer=window.setInterval(()=>show(index+1),4800);};
  prev?.addEventListener('click',()=>{show(index-1);start();});
  next?.addEventListener('click',()=>{show(index+1);start();});
  dots.forEach((d,i)=>d.addEventListener('click',()=>{show(i);start();}));
  slider.addEventListener('mouseenter',stop);
  slider.addEventListener('mouseleave',start);
  slider.addEventListener('focusin',stop);
  slider.addEventListener('focusout',start);
  const win=slider.querySelector('.slider-window');
  win?.addEventListener('touchstart',e=>{startX=e.changedTouches[0].clientX;deltaX=0;stop();},{passive:true});
  win?.addEventListener('touchmove',e=>{deltaX=e.changedTouches[0].clientX-startX;},{passive:true});
  win?.addEventListener('touchend',()=>{if(Math.abs(deltaX)>45)show(index+(deltaX<0?1:-1));start();},{passive:true});
  document.addEventListener('visibilitychange',()=>document.hidden?stop():start());
  show(0);start();
 }

})();