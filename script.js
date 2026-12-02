// pixel heart
const MAP=[".XXX...XXX.","XRRRX.XRRRX","XRHRRXRRRRX","XRHRRRRRRRX","XRRRRRRRRRX",".XRRRRRRRX.","..XRRRRRX..","...XRRRX...","....XRX....",".....X....."];
const COL={X:'#4a1426',R:'#C9184A',H:'#FFF1E6'};
let svg='';MAP.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='.')svg+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${COL[c]}"/>`}));
const heart=document.getElementById('h1');heart.innerHTML=svg;

// page 1 tape messages
const lines=["Yahhoo~!","Just a little introduction to the person behind this avatar","Take a peek around, won’t you? ;)"];
const t1=document.getElementById('t1'),x1=document.getElementById('x1');let li=0;
function show(){x1.textContent=lines[li];x1.classList.toggle('long',lines[li].length>20);heart.style.display=li===0?'':'none'}
show();
t1.addEventListener('click',()=>{li=(li+1)%lines.length;t1.classList.remove('swap');void t1.offsetWidth;t1.classList.add('swap');setTimeout(show,150)});

// background floaters on page 1
['fx','fx4'].forEach(id=>{const fx=document.getElementById(id);
function hs(f,o){let s='';MAP.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='.')s+=`<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${c==='X'?o:f}"/>`}));return `<svg viewBox="0 0 11 10" shape-rendering="crispEdges">${s}</svg>`}
for(let i=0;i<12;i++){const d=document.createElement('div');d.className='fl';const sz=14+Math.random()*22;
  d.style.cssText=`left:${Math.random()*92}%;width:${sz}px;height:${sz*.9}px;animation-duration:${9+Math.random()*9}s;animation-delay:-${Math.random()*14}s`;
  if(i%3===2){d.textContent='✦';d.style.fontSize=sz+'px';d.style.width='auto';d.style.height='auto'}else d.innerHTML=hs('#FAD2E1','#8d0f33');
  fx.appendChild(d)}});

// page 3 content
const SECS=[
 {h:'hobbies',c:['making so-so graphic designs','watching series','crocheting',['making whimsical websites','(recent obsession)']]},
 {h:'fandoms (unlimited!)',c:['anything Marvel & comics: I will never be quiet']},
 {h:'favorite genres',c:['fantasy','slasher horror','historical dramas']},
 {h:'little joys',c:['salty snacks','old cartoons','old music','old movies','nature','cats']}];
const sL=document.getElementById('secsL'),sR=document.getElementById('secsR');let n=0;const ROT=[-2,1.5,-1,2.5,-1.5,1];
SECS.forEach((s,si)=>{const sec=document.createElement('div');sec.className='sec';
  sec.innerHTML=`<span class="tp c hd">${s.h}</span><div class="chips"></div>`;
  const box=sec.querySelector('.chips');
  s.c.forEach(x=>{const [txt,note]=Array.isArray(x)?x:[x];const r=ROT[n%ROT.length];
    const el=document.createElement('div');el.className='chip';el.dataset.r=r;
    el.style.cssText=`transform:rotate(${r}deg);animation-delay:${.3+n*.08}s`;
    el.innerHTML=`<span class="tp ${n%2?'d':'b'}${txt.length>26?' wrap':''}">${txt}${note?`<small>${note}</small>`:''}</span>`;
    box.appendChild(el);n++});
  (si<2?sL:sR).appendChild(sec)});

// page flipping
const leaves=[...document.querySelectorAll('.leaf')].sort((a,b)=>a.dataset.i-b.dataset.i);
const pages=['pg0','pg1','pg2','pg3','pg4'].map(id=>document.getElementById(id));
let cur=0;
const els=[...leaves,document.getElementById('pg4')];
function place(){els.forEach((el,i)=>el.style.transform=`translateX(${(i-cur)*100}%)`)}
function go(d){
  const n=cur+d; if(n<0||n>4)return;
  cur=n;place();if(window.updDots)updDots(); pages.forEach((p,i)=>p.classList.toggle('active',i===cur));
}
document.querySelectorAll('.nav').forEach(b=>b.addEventListener('click',()=>go(+b.dataset.go)));
pages[0].classList.add('active');
els.forEach(e=>e.style.transition='none');place();void document.body.offsetWidth;els.forEach(e=>e.style.transition='');
let sx=null;const bk=document.getElementById('book');
bk.addEventListener('touchstart',e=>{sx=e.touches[0].clientX},{passive:true});
bk.addEventListener('touchend',e=>{if(sx===null)return;const dx=e.changedTouches[0].clientX-sx;sx=null;if(Math.abs(dx)>50)go(dx<0?1:-1)});

// wiggle fact tapes
document.querySelectorAll('.ft,.chip').forEach(el=>el.addEventListener('click',()=>{
  const r=+el.dataset.r;
  el.animate([{transform:`rotate(${r}deg)`},{transform:`rotate(${r+10}deg) scale(1.12)`},{transform:`rotate(${r-8}deg) scale(1.08)`},{transform:`rotate(${r}deg)`}],{duration:420,easing:'ease-out'});
}));

// comic captions + starburst
['issue #1: meet nee!','about the girl','treasure vault','the workshop','to be continued…'].forEach((s,i)=>{
  const d=document.createElement('div');d.className='cap';d.textContent=s;
  document.getElementById('pg'+i).appendChild(d)});
(function(){let pts=[];for(let i=0;i<32;i++){const r=i%2?78:100,a=i*Math.PI/16;pts.push((Math.cos(a)*r).toFixed(1)+','+(Math.sin(a)*r).toFixed(1))}
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.setAttribute('viewBox','-108 -108 216 216');s.setAttribute('class','burst');
  s.innerHTML=`<polygon points="${pts.join(' ')}" fill="#FFF1E6" stroke="#2a1018" stroke-width="3" stroke-linejoin="round"/>`;
  const pg=document.getElementById('pg1');pg.insertBefore(s,document.getElementById('c2'))})();

// page dots
const dotsEl=document.createElement('div');dotsEl.className='pgdots';
for(let i=0;i<5;i++)dotsEl.appendChild(document.createElement('i'));
document.getElementById('book').appendChild(dotsEl);
window.updDots=()=>[...dotsEl.children].forEach((d,i)=>d.classList.toggle('on',i===cur));updDots();

document.querySelectorAll('.ph,.cr').forEach(e=>e.innerHTML=svg);
// projects
const BASE='https://4zg7h6dry2-alt.github.io/';
const PROJ=[
 {n:'Doodle-O-Matic',u:'Doodle-O-Matic/',s:['tinkering'],d:'Brew fun nonsense out of thin air. A roulette that deals you the most ridiculous things to draw, best played with friends. Have fun!'},
 {n:'Font Fling',u:'Font-Fling/',s:['tinkering'],d:'A dating site for fonts. I was bored on a Tuesday and decided designers deserve a favorite font that matches their project. There are plenty of fonts out there, but boredom had me in a chokehold.'},
 {n:'Ticket Mischief',u:'ticket-mischief/',s:['completed'],d:'The name says it all ;)'},
 {n:'Esthétique Roulette',u:'-Esth-tique-Roulette/',s:['tinkering'],d:'Draw a card, borrow a world’s colors. A roulette of aesthetics and character palettes, with swatches you can tap to copy. Fresh colors every week.'},
 {n:'The Worry Log',u:'The-worry-log/',s:['tinkering','unfinished'],d:'A little place to drop your stress and your wishes. Still unfinished, but already usable.'},
 {n:'Logo Roulette',u:'Logo-Roulette/',s:['tinkering','unfinished'],d:'As ridiculous as Doodle-O-Matic, but with logos starring my mascots.'},
 {n:'The Kitsune Nook',u:'the-kitsune-nook-/',s:['tinkering','unfinished'],d:'A Pomodoro study app for students. The ambient sounds are testing me, but you can already study with Kitsu the kitsune.'}];
const R5=[-1.2,1,-.8,1.3,-1,.8,-1.3];
document.getElementById('projs').innerHTML=PROJ.map((p,i)=>`<a class="proj" href="${BASE+p.u}" target="_blank" rel="noopener" style="--r:${R5[i]}deg;animation-delay:${.3+i*.1}s"><span class="ptape">${p.n}</span><p>${p.d}</p><span class="pfoot"><span>${p.s.map(s=>`<span class="stamp ${s}">${s}</span>`).join('')}</span><b>open →</b></span></a>`).join('');

// tap an avatar for floating emojis
const EMO=['🩷','🎀','🌸','💕','🫶🏼'];
['c2','c3','c4','c5'].forEach(id=>{const el=document.getElementById(id);
  el.addEventListener('click',e=>{const f=el.closest('.face,.page'),r=f.getBoundingClientRect();
    for(let k=0;k<3;k++){const s=document.createElement('span');s.className='em';
      s.textContent=EMO[Math.floor(Math.random()*EMO.length)];
      s.style.left=(e.clientX-r.left+(k-1)*24)+'px';s.style.top=(e.clientY-r.top)+'px';
      s.style.setProperty('--dx',(Math.random()*60-30)+'px');s.style.setProperty('--rot',(Math.random()*50-25)+'deg');
      s.style.animationDelay=(k*.08)+'s';f.appendChild(s);setTimeout(()=>s.remove(),1700)}})});

// ---- image loader: finds your pictures (in assets/ or next to index.html), trims empty margins ----
function trimImg(img){
  return new Promise(done=>{
    const finish=()=>{img.classList.add('ok');done()};
    const run=()=>{
      try{
        const w=img.naturalWidth,h=img.naturalHeight,c=document.createElement('canvas');
        c.width=w;c.height=h;const x=c.getContext('2d');x.drawImage(img,0,0);
        const d=x.getImageData(0,0,w,h).data;let x0=w,y0=h,x1=-1,y1=-1;
        for(let y=0;y<h;y++)for(let i=0;i<w;i++)if(d[(y*w+i)*4+3]>10){if(i<x0)x0=i;if(i>x1)x1=i;if(y<y0)y0=y;if(y>y1)y1=y}
        const cw=x1-x0+1,ch=y1-y0+1;
        if(x1<0||(cw===w&&ch===h))return finish();
        const o=document.createElement('canvas');o.width=cw;o.height=ch;
        o.getContext('2d').drawImage(c,x0,y0,cw,ch,0,0,cw,ch);
        img.addEventListener('load',finish,{once:true});
        img.src=o.toDataURL('image/png');
      }catch(e){finish()}
    };
    if(img.complete&&img.naturalWidth)run();else img.addEventListener('load',run,{once:true});
  });
}
const NAMES={c1:'nee-lying',c2:'nee-standing',c3:'nee-peace',c4:'nee-cart',c5:'nee-pose'};
const missing=[];
function showMissing(){
  let b=document.getElementById('miss');
  if(!b){b=document.createElement('div');b.id='miss';
    b.style.cssText="position:absolute;left:10px;right:10px;top:10px;z-index:99;background:#fff;color:#C9184A;border:3px solid #2a1018;padding:6px 10px;font:700 .8rem Fredoka,sans-serif;text-align:center;border-radius:8px";
    document.getElementById('book').appendChild(b)}
  b.textContent='image not found: '+missing.join(', ')+' (check the file name and folder)';
}
function probe(u){return new Promise(r=>{const i=new Image();i.onload=()=>r(true);i.onerror=()=>r(false);i.src=u})}
async function findSrc(n){
  for(const e of ['png','PNG','webp','jpg','jpeg'])for(const f of ['assets/',''])
    if(await probe(f+n+'.'+e))return f+n+'.'+e;
  return null;
}
Promise.all(Object.entries(NAMES).map(async([id,n])=>{
  const img=document.getElementById(id);
  if(!img.src.startsWith('data:')){
    const u=await findSrc(n);
    if(!u){missing.push(n+'.png');showMissing();img.classList.add('ok');return}
    img.src=u;
  }
  await trimImg(img);
})).then(()=>{
  const c=document.getElementById('c4');
  if(c.naturalWidth)document.documentElement.style.setProperty('--cart-r',c.naturalHeight/c.naturalWidth);
});
setTimeout(()=>document.querySelectorAll('.char').forEach(i=>i.classList.add('ok')),2500);
.lying{animation:slide 1.1s cubic-bezier(.2,.9,.25,1) .2s both,floatSoft 4s ease-in-out 1.4s infinite}
@keyframes floatSoft{50%{transform:translateY(-3px) rotate(.2deg)}}
.p3 .nav.l{left:28px;right:auto}
