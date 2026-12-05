/* Remove the dark chalkboard matte from the original brand artwork. */
(()=> {
  const logos=[...document.querySelectorAll('img[src*="scienceduca-banner.png"]')];
  if(!logos.length)return;
  const source=new Image();
  source.onload=()=>{
    try{
      const canvas=document.createElement('canvas');
      canvas.width=source.naturalWidth;canvas.height=source.naturalHeight;
      const ctx=canvas.getContext('2d',{willReadFrequently:true});
      ctx.drawImage(source,0,0);
      const pixels=ctx.getImageData(0,0,canvas.width,canvas.height);
      const d=pixels.data;
      for(let i=0;i<d.length;i+=4){
        const peak=Math.max(d[i],d[i+1],d[i+2]);
        const opacity=Math.max(0,Math.min(1,(peak-38)/42));
        d[i+3]=Math.round(d[i+3]*opacity);
      }
      ctx.putImageData(pixels,0,0);
      const transparent=canvas.toDataURL('image/png');
      logos.forEach(logo=>{logo.src=transparent;logo.style.mixBlendMode='normal';logo.style.visibility='visible'});
    }catch(error){console.warn('ScienceEduca logo transparency:',error);logos.forEach(logo=>logo.style.visibility='visible')}
  };
  source.onerror=()=>logos.forEach(logo=>logo.style.visibility='visible');source.src=logos[0].src;
})();

document.body.classList.add('js');
const groups=[...document.querySelectorAll('.nav-group')];
function closeMenus(){groups.forEach(g=>{g.classList.remove('open');g.querySelector('.nav-toggle').setAttribute('aria-expanded','false')})}
groups.forEach(g=>{const button=g.querySelector('.nav-toggle');const setOpen=value=>{g.classList.toggle('open',value);button.setAttribute('aria-expanded',String(value))};button.addEventListener('click',()=>{const open=g.classList.contains('open');closeMenus();setOpen(!open)});g.addEventListener('mouseenter',()=>{if(matchMedia('(hover: hover) and (min-width:701px)').matches){closeMenus();setOpen(true)}});g.addEventListener('mouseleave',()=>{if(matchMedia('(hover: hover) and (min-width:701px)').matches)setOpen(false)});g.addEventListener('focusout',e=>{if(!g.contains(e.relatedTarget))setOpen(false)});button.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();closeMenus();setOpen(true);g.querySelector('.dropdown a').focus()}})});
document.addEventListener('click',e=>{if(!e.target.closest('.nav-group'))closeMenus()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){const active=document.querySelector('.nav-group.open');closeMenus();active?.querySelector('.nav-toggle').focus()}});
const menuButton=document.querySelector('[data-menu-toggle]'),nav=document.querySelector('.nav');menuButton.addEventListener('click',()=>{const open=nav.classList.toggle('mobile-open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Tanca el menú':'Obre el menú');menuButton.textContent=open?'×':'☰'});
const fullButton=document.querySelector('[data-fullscreen]');if(fullButton)fullButton.addEventListener('click',async()=>{const frame=document.querySelector('.game-frame');try{if(frame.requestFullscreen){await frame.requestFullscreen()}else{window.location.href=frame.getAttribute('src')}}catch{document.querySelector('#fullscreen-status').textContent='El navegador no permet la pantalla completa. Pots obrir el joc amb l’enllaç «Obre el joc en una pestanya».'}});

(()=>{if(document.querySelector('script[src*="sidebar.js"]'))return;const s=document.createElement('script');s.src=new URL('sidebar.js?v=20261205-paint',document.querySelector('script[src*="site.js"]').src).href;document.head.append(s)})();
