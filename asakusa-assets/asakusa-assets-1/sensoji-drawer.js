(() => {
  const handle=document.getElementById('history-handle');
  const drawer=document.getElementById('sensoji-history');
  const scrim=document.getElementById('history-scrim');
  const closeButton=document.getElementById('history-close');
  if(!handle||!drawer||!scrim||!closeButton)return;
  let previousFocus=null;
  function open(){
    previousFocus=document.activeElement;
    scrim.hidden=false;
    scrim.classList.add('is-open');
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden','false');
    handle.setAttribute('aria-expanded','true');
    document.body.classList.add('history-open');
    closeButton.focus();
  }
  function close(){
    drawer.classList.remove('is-open');
    scrim.classList.remove('is-open');
    drawer.setAttribute('aria-hidden','true');
    handle.setAttribute('aria-expanded','false');
    document.body.classList.remove('history-open');
    window.setTimeout(()=>{if(!drawer.classList.contains('is-open'))scrim.hidden=true},590);
    (previousFocus||handle).focus();
  }
  handle.addEventListener('click',open);
  closeButton.addEventListener('click',close);
  scrim.addEventListener('click',close);
  document.addEventListener('keydown',event=>{
    if(!drawer.classList.contains('is-open'))return;
    if(event.key==='Escape'){event.preventDefault();close()}
    if(event.key==='Tab'){
      const focusables=[...drawer.querySelectorAll('button,a[href]')];
      const first=focusables[0],last=focusables[focusables.length-1];
      if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus()}
      else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus()}
    }
  });
  let startX=0,startY=0;
  handle.addEventListener('touchstart',event=>{startX=event.touches[0].clientX;startY=event.touches[0].clientY},{passive:true});
  handle.addEventListener('touchend',event=>{const dx=event.changedTouches[0].clientX-startX,dy=event.changedTouches[0].clientY-startY;if(dx<-45&&Math.abs(dx)>Math.abs(dy))open()},{passive:true});
  drawer.addEventListener('touchstart',event=>{startX=event.touches[0].clientX;startY=event.touches[0].clientY},{passive:true});
  drawer.addEventListener('touchend',event=>{const dx=event.changedTouches[0].clientX-startX,dy=event.changedTouches[0].clientY-startY;if(dx>85&&Math.abs(dx)>Math.abs(dy)*1.3)close()},{passive:true});
})();
