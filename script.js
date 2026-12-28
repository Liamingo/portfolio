{
const $=(s,r=document)=>r.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e};
const calme=matchMedia('(prefers-reduced-motion:reduce)').matches;

// barre de progression du défilement
const bar=el('div','prog');$('header').append(bar);
const prog=()=>{const h=document.documentElement;bar.style.transform=`scaleX(${h.scrollTop/Math.max(1,h.scrollHeight-h.clientHeight)})`};
addEventListener('scroll',prog,{passive:true});prog();

// la ville bouge un peu avec la souris
if(!calme)all('.hero').forEach(h=>h.addEventListener('pointermove',e=>{const c=$('.city',h);c.style.setProperty('--px',(e.clientX/innerWidth-.5).toFixed(3))}));

// compteur de secrets
const NOMS={chat:'le chat du toit',terminal:'le terminal',turbo:'le mode turbo',flag:'le mini-défi'};
let vus=[];try{vus=JSON.parse(localStorage.getItem('secrets')||'[]').filter(k=>k in NOMS)}catch(e){}
const info=el('div','toast');info.setAttribute('role','status');document.body.append(info);let tm;
const dire=t=>{info.textContent=t;info.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>info.classList.remove('on'),4200)};
const maj=()=>all('.nbs').forEach(e=>e.textContent=`${vus.length}/4`);
const trouve=k=>{if(vus.includes(k))return false;vus.push(k);try{localStorage.setItem('secrets',JSON.stringify(vus))}catch(e){}maj();
  dire(vus.length===4?'Secret trouvé : '+NOMS[k]+'. Tu les as tous, bravo !':`Secret trouvé : ${NOMS[k]} (${vus.length}/4)`);return true};
maj();

// 1. le chat
all('.chat').forEach(c=>c.addEventListener('click',()=>{c.classList.remove('hop');void c.getBoundingClientRect();c.classList.add('hop');if(!trouve('chat'))dire('Miaou.')}));

// 2. le mode turbo : code Konami, ou 5 clics sur l'emblème
const turbo=()=>{const on=document.body.classList.toggle('turbo');if(!on||!trouve('turbo'))dire(on?'Mode turbo activé.':'Mode turbo coupé.')};
const K=['ArrowUp','ArrowUp','ArrowDown','ArrowDown','ArrowLeft','ArrowRight','ArrowLeft','ArrowRight','b','a'];let ki=0;
addEventListener('keydown',e=>{const k=e.key.length===1?e.key.toLowerCase():e.key;ki=k===K[ki]?ki+1:k===K[0]?1:0;if(ki===K.length){ki=0;turbo()}});
let n=0,nt;$('.logo').addEventListener('click',()=>{const l=$('.logo');l.classList.remove('gl');void l.offsetWidth;l.classList.add('gl');clearTimeout(nt);nt=setTimeout(()=>n=0,1800);if(++n===5){n=0;turbo()}});

// 3. le terminal, 4. le mini-défi
const T=el('dialog','term');T.setAttribute('aria-label','Terminal');
const tete=el('div','tt'),fermer=el('button','','Fermer');tete.append(el('span','','liam@portfolio'),fermer);
const sortie=el('div','to');sortie.setAttribute('aria-live','polite');
const f=el('form'),ent=el('input');ent.id='cmd';ent.autocomplete='off';ent.spellcheck=false;ent.setAttribute('autocapitalize','off');ent.setAttribute('aria-label','Commande');f.append(el('span','','$'),ent);
T.append(tete,sortie,f);document.body.append(T);
const ecrire=(t,c)=>{t.split('\n').forEach(l=>sortie.append(el('p',c,l||'\u00a0')));sortie.scrollTop=1e6};
const HEX='666c61677b707265745f706f75725f6c655f73746167657d';
const lire=h=>{h=h.replace(/\s/g,'');return /^([0-9a-f]{2})+$/i.test(h)?h.match(/../g).map(x=>String.fromCharCode(parseInt(x,16))).join(''):null};
const P={ctf:'projet-ctf',cineshop:'projet-cineshop',dominion:'projet-dominion',gamejam:'projet-gamejam',contact:'contact',competences:'competences',accueil:'index'};
const aller=p=>{T.close();if($('.v'))location.hash=p;else location.href=p+'.html'};
const C={
 aide:()=>'whoami      qui je suis\nls          les pages du site\nouvre X     ouvrir une page (ex : ouvre ctf)\nstage       ce que je cherche\ndefi        un mini-défi, comme dans mon CTF\nturbo       à tes risques\nclear       vider l\'écran',
 whoami:()=>'Liam Cazorla, étudiant en 2e année de BUT Informatique à Montpellier.',
 ls:()=>Object.keys(P).join('  '),
 ouvre:a=>{if(a in P){aller(P[a]);return}return 'Page inconnue. Tape ls pour voir la liste.'},
 stage:()=>'Stage en informatique à partir d\'avril 2027.\nliam.cazorla@etu.umontpellier.fr',
 defi:()=>'Ce message cache un flag, écrit en hexadécimal :\n'+HEX+'\nLa commande hex peut t\'aider. Ensuite, tape : flag ta_réponse',
 hex:a=>a?(lire(a)??'Ce n\'est pas de l\'hexadécimal.'):'Utilisation : hex 4c69616d',
 flag:a=>{if(a!==lire(HEX))return 'Raté. Tape defi pour relire l\'énoncé.';trouve('flag');return 'Bien joué ! Le même genre de défi, en plus dur, est dans mon CTF : ouvre ctf'},
 turbo:()=>{turbo()},
 sudo:()=>'Bien tenté. Cet incident sera signalé.',
 miaou:()=>'Le chat est quelque part sur un toit.',
 clear:()=>{sortie.replaceChildren()}};
C.help=C.aide;C.open=C.ouvre;
const ouvrir=()=>{if(!sortie.childElementCount)ecrire('Bienvenue. Tape aide pour voir les commandes.');T.showModal();ent.focus();trouve('terminal')};
f.addEventListener('submit',e=>{e.preventDefault();const l=ent.value.trim();if(!l)return;ent.value='';ecrire('$ '+l,'moi');const [c,...a]=l.split(/\s+/),k=c.toLowerCase();
 const r=Object.hasOwn(C,k)?C[k](a.join(' ')):`${c} : commande inconnue. Tape aide.`;if(r)ecrire(r)});
fermer.addEventListener('click',()=>T.close());T.addEventListener('click',e=>{if(e.target===T)T.close()});
all('.ot').forEach(b=>b.addEventListener('click',ouvrir));
console.log('%cTu regardes le code ? Bon réflexe.','font:700 18px monospace;color:#f7e800;background:#0a0a0f;padding:8px 14px');
console.log('Il y a 4 secrets sur ce site. Le terminal est en bas de page.');
}
