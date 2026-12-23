function sh(s,th,i,n,t){const e=x=>String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>'),hi=x=>e(x).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const u=i||0,dc=th.dc||'full',st=th.st||'glow',num=String(u+1).padStart(2,'0'),tot=String(n||1).padStart(2,'0');
const c={e,hi,u,num,tot,th,t:t||'',F:dc=='full',O:dc!='none',vtx:hi(s.text)||'<i>Preencha o texto do versículo</i>',
lens:`<svg viewBox="0 0 420 420"><defs><clipPath id="cl${u}"><circle cx="150" cy="150" r="112"/></clipPath></defs><circle cx="215" cy="215" r="112" fill="currentColor" clip-path="url(#cl${u})"/><g fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="150" cy="150" r="112"/><circle cx="215" cy="215" r="112"/><circle cx="280" cy="280" r="112"/></g></svg>`,
ar:`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"><path d="M54 10 10 54M10 26v28h28"/></svg>`,
pl:(k,x)=>`<div class="pl ${k}">${x}</div>`,
hd:`<div class="hd"><b>${e(t||'')}</b><i></i><em>${num} / ${tot}</em></div>`,
sp:(r=>{const k=r.lastIndexOf(' ');return k>0?[r.slice(0,k),r.slice(k+1)]:[r,'']})(String(s.ref||''))};
const f={glow:st_glow,ed:st_ed,po:st_po,se:st_se,bc:st_bc,ci:st_ci,au:st_au,su:st_su,pp:st_pp,ct:st_ct,fg:st_fg,cc:st_cc}[st]||st_glow;
let v=vars(th);const fs=+s.fs||1;if(fs!=1)v+=`;--k:${th.k*fs}`+(th.vs&&s.t=='verse'?`;--vs:${Math.round(th.vs*fs)}px`:'');
return`<div class="sl s-${st} ${s.t}${s.al?' al-'+s.al:''}" style="${v}">${f(s,c)}</div>`}
function st_glow(s,c){const{e,hi,F,O,pl,lens,ar}=c,orb=k=>O?`<i class="orb ${k}"></i>`:'';let o='',b='',x='';
if(s.t=='cover'){o=orb('oc')+(F?pl('p1',lens)+pl('p2',ar):'');b=`<h1 class="dp hg">${e(s.sub)}</h1><div class="dp tt">${e(s.title)}</div>`}
else if(s.t=='verse'){const cv=c.sp[1],z=cv.length<=6?124:cv.length<=8?96:cv.length<=11?72:54;o=orb('ov')+(F?pl('p3',lens):'');x=`<div class="vl dp"><div class="bk">${e(c.sp[0])}</div><div class="cv" style="font-size:${z}px">${e(cv)}</div></div><div class="vd"></div><div class="vc"><div class="vt">${c.vtx}</div></div>`}
else if(s.t=='phrase'){o=orb('op')+(F?pl('p4',ar):'');b=`<div class="vt ph">${hi(s.text)}</div>`}
else{o=orb('oe')+(F?'<div class="bl"></div>':'');b=`<h2 class="dp">${e(s.main)}</h2>${F?`<div class="ar">${ar}</div>`:''}${s.sub?`<div class="dp tt" style="font-size:40px;opacity:.8">${e(s.sub)}</div>`:''}`}
return o+c.hd+x+(b?`<div class="bd">${b}</div>`:'')}
function st_ed(s,c){const{e,hi}=c;const ch=`<div class="rt"></div><div class="rb"></div>${s.t!='cover'&&c.t?`<div class="br"><i></i><span>${e(c.t)}</span></div>`:''}<div class="cn"><b>${c.num}</b> / ${c.tot}</div>`;let b;
if(s.t=='cover')b=`<h1 class="d1">${e(s.sub)}</h1><div class="ru"></div><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="vb"><div class="vr"></div><div><div class="vt">${c.vtx}</div><div class="kk">${e(s.ref)}</div></div></div>`;
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div><div class="ru"></div>`;
else b=`<h2>${e(s.main)}</h2><div class="ru"></div>${s.sub?`<div class="tt sb">${e(s.sub)}</div>`:''}`;
return(s.t=='cover'||s.t=='end'?`<div class="vv"><span>${e(c.t)}</span><i></i></div>`:'')+ch+`<div class="bd">${b}</div>`}
function st_po(s,c){const{e,hi}=c,cn=`<div class="tl">${e(c.t)}</div><div class="cn">${c.num} / ${c.tot}</div>`,bn=(x,top)=>{const z=Math.max(60,Math.min(170,Math.floor(1650/(Math.max(String(x).length,1)*.5))));return`<div class="bn" style="top:${top}px"><span style="font-size:${z}px">${e(x)}</span></div>`};
if(s.t=='cover')return cn+`<h1 class="g1">${e(s.sub)}</h1>`+bn(s.title,680);
if(s.t=='verse'){const r=String(s.ref||''),z=Math.min(140,Math.floor(1700/(Math.max(r.length,1)*.46)));return cn+`<div class="hb"><span style="font-size:${z}px">${e(r)}</span></div><div class="bd"><div class="vt">${c.vtx}</div></div>`}
if(s.t=='phrase')return cn+`<div class="bd"><div class="vt ph">${hi(s.text)}</div><i class="ul"></i></div>`;
const w=String(s.main||'').split(' '),a=w.shift();return cn+`<h1 class="g1 g2">${e(a)}</h1>`+bn(w.join(' ')||s.sub||'',700)}
function st_ci(s,c){const{e,hi}=c;let b;
if(s.t=='cover')b=`<h1 class="c1">${e(s.sub)}</h1><i class="ln"></i><div class="t1">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="vt">${c.vtx}</div><div class="rf">${e(s.ref)}</div>`;
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div><i class="ln"></i>`;
else b=`<h2>${e(s.main)}</h2><i class="ln"></i>${s.sub?`<div class="t1">${e(s.sub)}</div>`:''}`;
return`<i class="lb t"></i><i class="lb b"></i><div class="bd">${b}</div><div class="cn">${c.num} / ${c.tot}</div>`}
function st_au(s,c){const{e,hi}=c;let b;
if(s.t=='cover')b=`<h1 class="ah">${e(s.sub)}</h1><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="ap">${e(s.ref)}</div><div class="vt">${c.vtx}</div>`;
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div>`;
else b=`<h2>${e(s.main)}</h2>${s.sub?`<div class="tt">${e(s.sub)}</div>`:''}`;
return`<i class="ab a1"></i><i class="ab a2"></i><i class="ab a3"></i><div class="gl"></div><div class="cn">${c.num} / ${c.tot}</div><div class="bd">${b}</div>`}
function st_su(s,c){const{e,hi}=c,hr=`<div class="gd g1"></div><div class="gd g2"></div><div class="gd g3"></div><div class="hr"><span>${e(c.t)}</span><span>${c.num} / ${c.tot}</span><i></i></div>`;
if(s.t=='cover')return hr+`<i class="sq"></i><div class="st"><i></i>${e(s.title)}</div><h1 class="sg">${e(s.sub)}</h1>`;
if(s.t=='verse'){const z=Math.min(200,Math.floor(760/(Math.max(c.sp[1].length,1)*.62)));return hr+`<div class="sv"><div class="bb">${e(c.sp[0])}</div><div class="cv" style="font-size:${z}px">${e(c.sp[1])}</div></div><div class="vc"><div class="vt">${c.vtx}</div></div>`}
if(s.t=='phrase')return hr+`<div class="bd"><div class="vt ph">${hi(s.text)}</div><i class="ul"></i></div>`;
const w=String(s.main||'').split(' '),a=w.shift();return hr+`<i class="sq"></i><div class="se"><h1 class="sg2">${e(a)}</h1><div class="st2">${e(w.join(' '))}</div></div>`}
function st_pp(s,c){const{e,hi}=c,mk='<i class="mk"></i>';let b;
if(s.t=='cover')b=`${mk}<h1 class="pd">${e(s.sub)}</h1><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=`${mk}<div class="rf">${e(s.ref)}</div><div class="vt">${c.vtx}</div>`;
else if(s.t=='phrase')b=`${mk}<div class="vt ph">${hi(s.text)}</div>`;
else{const w=String(s.main||'').split(' '),l=w.pop();b=`${mk}<h2>${e(w.join(' '))} <em>${e(l)}</em></h2>${s.sub?`<div class="tt">${e(s.sub)}</div>`:''}`}
return`<div class="fr"></div><div class="tl">${e(c.t)}</div><div class="cn">${c.num} / ${c.tot}</div><div class="bd">${b}</div>`}
function st_ct(s,c){const{e,hi}=c;let b;
if(s.t=='cover')b=`<h1 class="dd">${e(s.sub)}</h1><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="rp">${e(s.ref)}</div><div class="vt">${c.vtx}</div>`;
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div>`;
else b=`<h2>${e(s.main)}</h2>${s.sub?`<div class="tt">${e(s.sub)}</div>`:''}`;
return`<div class="pill pa">${e(c.t)}</div><div class="pill pb">${c.num} / ${c.tot}</div><div class="bd">${b}</div>`}
// Fogo: quadros de uma simulação de fluido (ferramentas/fogo), tocados em ciclo num canvas.
function fgfire(src){if(window.__fgf||matchMedia('(prefers-reduced-motion:reduce)').matches)return;window.__fgf=1;const N=48,C=6,W=600,H=500,FPS=20,im=new Image();
  const B=Array.from({length:26},(_,i)=>{const r=k=>{const x=Math.sin(i*127.1+k*311.7)*43758.5453;return x-Math.floor(x)};return{x:150+r(1)*350,y:250+r(2)*110,v:.10+r(3)*.13,f:r(4),d:(r(5)-.4)*120,s:.7+r(6)*1.5}});
  function pinta(x,t){const q=t*FPS%N,a=Math.floor(q),b=(a+1)%N,k=q-a;x.globalCompositeOperation='source-over';[[a,1],[b,k]].forEach(([n,al])=>{x.globalAlpha=al;x.drawImage(im,n%C*W,(n/C|0)*H,W,H,0,0,W,H)});
    x.globalCompositeOperation='lighter';B.forEach(e=>{const p=(t*e.v+e.f)%1,X=e.x+e.d*p+Math.sin(p*9+e.f*20)*9,Y=e.y-p*330;x.globalAlpha=Math.min(1,p*8)*(1-p)*Math.max(0,Math.min(1,Y/70));x.fillStyle='#ff7a1e';x.beginPath();x.arc(X,Y,e.s*1.9,0,7);x.fill();x.fillStyle='#ffd9a0';x.beginPath();x.arc(X,Y,e.s*.8,0,7);x.fill()})}
  let u=0;function loop(ts){requestAnimationFrame(loop);if(ts-u<32)return;u=ts;document.querySelectorAll('canvas.fcv').forEach(c=>{if(c.closest('.tb'))return;const pg=c.closest('.pg');if(pg&&!pg.classList.contains('on')&&document.documentElement.classList.contains('js'))return;const r=c.getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<innerHeight)pinta(c.getContext('2d'),ts/1000)})}
  im.onload=()=>requestAnimationFrame(loop);im.src=src}
function fgscene(){const R=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)},f=n=>Math.round(n*10)/10;let st='',gr='',pi='';
for(let i=0;i<80;i++)st+=`<circle cx="${f(R(i)*1920)}" cy="${f(R(i+200)*(R(i)>.47?230:520))}" r="${f(.7+R(i+400)*1.3)}" opacity="${(.15+.5*R(i+600)).toFixed(2)}"/>`;
for(let i=0;i<150;i++){const x=R(i+30)*1920;if(x>335&&x<530)continue;const d=Math.abs(x-560)/900,h=10+R(i+32)*24,l=(R(i+33)-.5)*12,y=930+R(i+31)*34;gr+=`<path d="M${f(x)} ${f(y)}q${f(l*.3)} ${f(-h*.5)} ${f(l)} ${f(-h)}" stroke="${d<.5&&i%3?'#8a4a1c':'#17131f'}" opacity="${f(Math.max(.25,1-d))}"/>`}
const pine=(x,b,h,c)=>{let d='';for(let k=0;k<5;k++){const y=b-h+h*.17*k,w=h*(.09+.055*k);d+=`M${f(x)} ${f(y)}L${f(x+w)} ${f(y+h*.29)}Q${f(x)} ${f(y+h*.24)} ${f(x-w)} ${f(y+h*.29)}Z`}return`<path d="${d}M${x-h*.02} ${b-h*.1}h${f(h*.04)}v${f(h*.12)}h${f(-h*.04)}z" fill="${c}"/>`};
[[34,925,330,1],[118,935,250,1],[-20,940,280,0],[925,930,190,1],[985,938,250,0],[1052,940,170,1]].forEach(([x,b,h,k])=>pi+=pine(x,b,h,k?'#0d0b16':'#090811'));
const jan=(x,y,w,h)=>`<g><rect x="${x-26}" y="${y-26}" width="${w+52}" height="${h+52}" rx="30" fill="url(#fgLuz)" opacity=".55"/><rect x="${x-6}" y="${y-6}" width="${w+12}" height="${h+12}" fill="#1a0f0c"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#fgJan)"/><path d="M${x+w/2} ${y}v${h}M${x} ${y+h*.4}h${w}" stroke="#2a1610" stroke-width="5"/><rect x="${x-11}" y="${y+h+6}" width="${w+22}" height="7" fill="#4a2a1c"/></g>`;
let tb='';for(let y=640;y<900;y+=19)tb+=`M262 ${y}H598`;let tw='';for(let y=694;y<900;y+=19)tw+=`M604 ${y}H796`;let te='';for(let k=1;k<6;k++){const y=540+k*21;te+=`M${600+k*3} ${y}H${806+k*3.4}`}
return`<svg class="scn" viewBox="0 0 1920 1080" aria-hidden="true"><defs>
<radialGradient id="fgCeu" gradientUnits="userSpaceOnUse" cx="500" cy="560" r="1050"><stop offset="0" stop-color="#ff7a2a" stop-opacity=".50"/><stop offset=".28" stop-color="#b8381c" stop-opacity=".30"/><stop offset=".62" stop-color="#5a1c3a" stop-opacity=".14"/><stop offset="1" stop-color="#2a1440" stop-opacity="0"/></radialGradient>
<linearGradient id="fgHor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a1830" stop-opacity="0"/><stop offset="1" stop-color="#6a2a30" stop-opacity=".55"/></linearGradient>
<linearGradient id="fgPar" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a4028"/><stop offset=".35" stop-color="#4a271d"/><stop offset="1" stop-color="#2a1715"/></linearGradient>
<linearGradient id="fgPar2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5e3022"/><stop offset="1" stop-color="#22120f"/></linearGradient>
<linearGradient id="fgTel" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a2f1c"/><stop offset="1" stop-color="#241214"/></linearGradient>
<linearGradient id="fgJan" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff0c0"/><stop offset=".55" stop-color="#ffc868"/><stop offset="1" stop-color="#f28a2e"/></linearGradient>
<radialGradient id="fgLuz"><stop offset="0" stop-color="#ffb050" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a30" stop-opacity="0"/></radialGradient>
<linearGradient id="fgChao" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1d1218"/><stop offset="1" stop-color="#08070d"/></linearGradient>
<radialGradient id="fgPoca" gradientUnits="userSpaceOnUse" cx="0" cy="0" r="1" gradientTransform="translate(520 925) scale(760 130)"><stop offset="0" stop-color="#ff8a34" stop-opacity=".62"/><stop offset=".5" stop-color="#c2481c" stop-opacity=".22"/><stop offset="1" stop-color="#c2481c" stop-opacity="0"/></radialGradient>
<linearGradient id="fgCam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb45a" stop-opacity=".75"/><stop offset="1" stop-color="#ff8a34" stop-opacity=".04"/></linearGradient></defs>
<g fill="#fff">${st}</g><rect width="1920" height="1080" fill="url(#fgCeu)"/><rect y="560" width="1920" height="380" fill="url(#fgHor)"/>
<path d="M0 800L170 700 330 780 520 690 760 790 980 705 1180 780 1390 690 1610 785 1790 720 1920 770V1000H0Z" fill="#1a1020"/><path d="M0 868C260 812 500 850 800 838S1400 800 1920 856V1000H0Z" fill="#120c18"/>${pi}
<path d="M0 908C300 884 760 890 1100 902S1700 930 1920 912V1080H0Z" fill="url(#fgChao)"/><rect y="790" width="1500" height="290" fill="url(#fgPoca)"/></svg>
<svg class="scn" viewBox="0 0 1920 1080" aria-hidden="true">
<path d="M604 660H796V904H604Z" fill="url(#fgPar2)"/><path d="${tw}" stroke="#000" stroke-opacity=".20" stroke-width="2.5"/><path d="M590 540H806L830 666H590Z" fill="url(#fgTel)"/><path d="${te}" stroke="#000" stroke-opacity=".28" stroke-width="3"/><path d="M590 660H832V674H590Z" fill="#8a4426"/>
<path d="M262 590L430 424 598 590V906H262Z" fill="url(#fgPar)"/><path d="${tb}" stroke="#000" stroke-opacity=".20" stroke-width="2.5"/><path d="M598 600V906H616V676Z" fill="#000" opacity=".12"/>
<path d="M430 392L648 612 626 634 430 438 234 634 212 612Z" fill="#7a3a22"/><path d="M430 392L648 612 641 619 430 408 219 619 212 612Z" fill="#ffb45c"/>
${jan(399,520,62,84)}${jan(294,704,64,92)}${jan(502,704,64,92)}${jan(664,724,72,80)}
<path d="M386 906V742Q386 698 430 698T474 742V906Z" fill="#1a0f0c"/><path d="M394 906V744Q394 706 430 706T466 744V906Z" fill="#6b3018"/><path d="M430 706V906M394 778H466M394 842H466" stroke="#3c1a0e" stroke-width="4"/><path d="M408 752Q408 724 430 724T452 752V764H408Z" fill="url(#fgJan)"/><circle cx="457" cy="818" r="5" fill="#ffcf7a"/>
<path d="M372 906H488V918H372Z" fill="#5a3222"/><path d="M360 918H500V932H360Z" fill="#40231a"/>
<path d="M368 932H492C520 980 590 1020 700 1080H250C330 1020 356 980 368 932Z" fill="url(#fgCam)" opacity=".5"/><g fill="none" stroke-width="2.6" stroke-linecap="round">${gr}</g></svg>
<canvas class="fcv" width="600" height="500"></canvas><i class="fgb"></i>`}
function st_fg(s,c){const{e,hi}=c;let b;
if(s.t=='cover')b=`<h1 class="fh">${e(s.sub)}</h1><div class="ft2">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="vt">${c.vtx}</div><div class="rf">${e(s.ref)}</div>`;
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div>`;
else b=`<h2 class="fh">${e(s.main)}</h2>${s.sub?`<div class="ft2">${e(s.sub)}</div>`:''}`;
return`${fgscene()}<div class="fx">${b}</div><div class="cn">${c.num} / ${c.tot}</div>`}
function st_cc(s,c){const{e,hi}=c,N=Math.max(1,+c.tot),gap=Math.min(22,Math.floor(560/N)),rl=Array.from({length:N},(_,i)=>`<i${i==c.u?' class="on"':''} style="margin-top:${i?gap:0}px"></i>`).join(''),
ac=t=>{t=String(t||'');let i=t.lastIndexOf(' ');if(i<0)i=t.indexOf('-');return i<0?e(t):e(t.slice(0,i+1))+'<em>'+e(t.slice(i+1))+'</em>'};let b;
if(s.t=='cover')b=`<h1>${ac(s.sub)}</h1><div class="sp">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="cd${c.th.cd=='hl'?' hl':''}"><div class="cb">${e(s.ref)}</div><div class="vt">${c.vtx}</div></div>`;
else if(s.t=='phrase')b=`<div class="cd"><div class="vt ph">${/\*\*/.test(s.text)?hi(s.text):ac(s.text)}</div></div>`;
else b=`<h2>${ac(s.main)}</h2>${s.sub?`<div class="sp">${e(s.sub)}</div>`:''}`;
return`<div class="rl">${rl}</div><div class="tl">${e(c.t)}</div><div class="bd">${b}</div><div class="cn">${c.num} / ${c.tot}</div>`}
function st_se(s,c){const{e,hi}=c;let b;
if(s.t=='cover')b=`<i class="or"></i><h1 class="sd">${e(s.sub)}</h1><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="qm">“</div><div class="vt">${c.vtx}</div><div class="rf">${e(s.ref)}</div>`;
else if(s.t=='phrase')b=`<i class="or"></i><div class="vt ph">${hi(s.text)}</div><i class="or b"></i>`;
else b=`<h2>${e(s.main)}</h2><i class="or b"></i>${s.sub?`<div class="tt">${e(s.sub)}</div>`:''}`;
return`<div class="fr"></div><div class="bd">${b}</div><div class="cn">${c.num} / ${c.tot}</div>`}
function st_bc(s,c){const{e,hi,F}=c;const cn=`<div class="cn">${c.num} / ${c.tot}</div>`;
if(s.t=='cover')return`<div class="pn c"><i class="sh" style="width:640px;height:640px;left:-230px;bottom:-230px"></i>${F?'<i class="rn" style="width:230px;height:230px;left:380px;top:110px"></i>':''}</div>${cn}<div class="bd" style="left:790px;right:80px"><h1 class="bg1">${e(s.sub)}</h1><div class="tt">${e(s.title)}</div></div>`;
if(s.t=='verse'){const cv=c.sp[1],z=Math.min(150,Math.floor(680/Math.max(cv.length,1)));return`<div class="pn v"><i class="sh" style="width:420px;height:420px;left:-150px;top:-150px"></i><div class="tx"><div class="bb">${e(c.sp[0])}</div><div class="cv" style="font-size:${z}px">${e(cv)}</div></div></div>${cn}<div class="vc"><div class="vt">${c.vtx}</div></div>`}
if(s.t=='phrase')return`<i class="sh" style="width:760px;height:760px;right:-240px;bottom:-320px"></i>${cn}<div class="bd" style="left:var(--m);right:80px"><div class="vt ph">${hi(s.text)}</div></div>`;
return`<i class="sh" style="width:900px;height:900px;right:-260px;top:140px"></i>${F?'<i class="rn" style="width:420px;height:420px;right:360px;top:60px"></i>':''}${cn}<div class="bd" style="left:var(--m);right:80px"><h2>${e(s.main)}</h2>${s.sub?`<div class="tt">${e(s.sub)}</div>`:''}</div>`}
function fit(v){const ph=v.classList.contains('ph'),sl=!ph&&v.closest('[style*="--vs"]');v.style.fontSize='';let f=parseFloat(getComputedStyle(v).fontSize);const poe=()=>sl?sl.style.setProperty('--vs',f+'px'):v.style.fontSize=f+'px';if(!sl)poe();
  const ov=()=>v.scrollHeight>v.clientHeight+f*.3||ph&&v.scrollWidth>v.clientWidth+2;while(ov()&&f>20){f-=2;poe()}}
const esc=x=>String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
