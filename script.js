{
const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;

// barre de progression du défilement
const bar=document.createElement('div');bar.className='prog';$('header').append(bar);
const prog=()=>{const h=document.documentElement;bar.style.transform=`scaleX(${h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)})`};
addEventListener('scroll',prog,{passive:true});prog();

// la ville bouge un peu avec la souris
if(!calme)all('.hero').forEach(h=>h.addEventListener('pointermove',e=>{const c=$('.city',h);c.style.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3))}));

// pas de lecture automatique si l'utilisateur préfère moins d'animations
if(calme)all('video').forEach(v=>{v.autoplay=false;v.pause()});
}
