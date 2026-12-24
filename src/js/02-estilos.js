function sh(s,th,i,n,t){const e=x=>String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>'),hi=x=>e(x).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const u=i||0,dc=th.dc||'full',st=th.st||'glow',num=String(u+1).padStart(2,'0'),tot=String(n||1).padStart(2,'0');
const c={e,hi,u,num,tot,th,t:t||'',F:dc=='full',O:dc!='none',vtx:hi(s.text)||'<i>Preencha o texto do versículo</i>',
lens:`<svg viewBox="0 0 420 420"><defs><clipPath id="cl${u}"><circle cx="150" cy="150" r="112"/></clipPath></defs><circle cx="215" cy="215" r="112" fill="currentColor" clip-path="url(#cl${u})"/><g fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="150" cy="150" r="112"/><circle cx="215" cy="215" r="112"/><circle cx="280" cy="280" r="112"/></g></svg>`,
ar:`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"><path d="M54 10 10 54M10 26v28h28"/></svg>`,
pl:(k,x)=>`<div class="pl ${k}">${x}</div>`,
hd:`<div class="hd"><b>${e(t||'')}</b><i></i><em>${num} / ${tot}</em></div>`,
sp:(r=>{const k=r.lastIndexOf(' ');return k>0?[r.slice(0,k),r.slice(k+1)]:[r,'']})(String(s.ref||''))};
const f={glow:st_glow,ed:st_ed,po:st_po,se:st_se,bc:st_bc,ci:st_ci,au:st_au,su:st_su,pp:st_pp,ct:st_ct,fg:st_fg,cc:st_cc,mt:st_mt,jo:st_jo,fo:st_fo,re:st_re,rv:st_rv}[st]||st_glow;
const R=s.t=='verse'&&!REFX.includes(st)?refEst(th):'',G=st=='au'&&(s.t=='verse'||s.t=='phrase')?th.gr:null;let v=vars(th);if(G)v+=`;--gr:${G}`;const z=JSON.stringify(fatores(s,th)),m=JSON.stringify(lugares(s,th));if(th.vs&&s.t=='verse'&&+s.tz?.text)v+=`;--vs:${Math.round((th.vs0||th.vs)*s.tz.text)}px`;
return`<div class="sl s-${st} ${s.t}${s.al?' al-'+s.al:''}${classesEl(s,th)}${R?` rfz rf${R[1]}${R[0]>1?' rff':''}`:''}"${R?` data-rf="${R}"`:''}${G!=null?` data-gr="${G}"`:''} ${z!='{}'?`data-z='${z}' `:''}${m!='{}'?`data-m='${m}' `:''}${+th.ds?.[s.t]?`data-d="${+th.ds[s.t]}" `:''}${s.t=='verse'&&(s.tz?.text!=null||th.vm&&th.vm!=1)?'data-u="1" ':''}style="${v}">${f(s,c)}${logosHTML(s,th)}</div>`}
function st_glow(s,c){const{e,hi,F,O,pl,lens,ar}=c,orb=k=>O?`<i class="orb ${k}"></i>`:'';let o='',b='',x='';
if(s.t=='cover'){o=orb('oc')+(F?pl('p1',lens)+pl('p2',ar):'');b=`<h1 class="dp hg">${e(s.sub)}</h1><div class="dp tt">${e(s.title)}</div>`}
else if(s.t=='verse'){const cv=c.sp[1],z=cv.length<=6?124:cv.length<=8?96:cv.length<=11?72:54;o=orb('ov')+(F?pl('p3',lens):'');x=`<div class="vl dp"><div class="bk">${e(c.sp[0])}</div><div class="cv" style="font-size:${z}px">${e(cv)}</div></div><div class="vd"></div><div class="vc"><div class="vt">${c.vtx}</div></div>`}
else if(s.t=='phrase'){o=orb('op')+(F?pl('p4',ar):'');b=`<div class="vt ph">${hi(s.text)}</div>`}
else{o=orb('oe')+(F?'<div class="bl"></div>':'')+(temEl(s,c.th,'le')?pl('p1',lens):'');b=`<h2 class="dp">${e(s.main)}</h2>${F?`<div class="ar">${ar}</div>`:''}${s.sub?`<div class="dp tt" style="font-size:40px;opacity:.8">${e(s.sub)}</div>`:''}`}
return o+c.hd+x+(b?`<div class="bd">${b}</div>`:'')}
function st_ed(s,c){const{e,hi}=c;const ch=`<div class="rt"></div><div class="rb"></div>${s.t!='cover'&&c.t?`<div class="br"><i></i><span>${e(c.t)}</span></div>`:''}<div class="cn"><b>${c.num}</b> / ${c.tot}</div>`;let b;
if(s.t=='cover')b=`<h1 class="d1">${e(s.sub)}</h1><div class="ru"></div><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="vb"><div class="vr"></div><div><div class="vt">${c.vtx}</div><div class="kk">${e(s.ref)}</div></div></div>`;
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div><div class="ru"></div>`;
else b=`<h2>${e(s.main)}</h2><div class="ru"></div>${s.sub?`<div class="tt sb">${e(s.sub)}</div>`:''}`;
return(s.t=='cover'||s.t=='end'?`${c.t?`<div class="vv"><span>${e(c.t)}</span><i></i></div>`:''}`:'')+ch+`<div class="bd">${b}</div>`}
function st_po(s,c){const{e,hi}=c,cn=`<div class="tl">${e(c.t)}</div><div class="cn">${c.num} / ${c.tot}</div>`,bn=(x,top)=>{const z=Math.max(60,Math.min(170,Math.floor(1650/(Math.max(String(x).length,1)*.5))));return!String(x||'').trim()?'':`<div class="bn" style="top:${top}px"><span style="font-size:${z}px">${e(x)}</span></div>`};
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
// referência com as opções de traço e retângulo, junto do texto
function refTxt(s,c,vt){const r=refDe(c.th);return`<div class="fx r${r[0]}" data-r="${r}" data-g="${c.th.tp?.['verse.ref']?.lh||1}"><div class="rf">${c.e(s.ref)}</div><div class="vt">${vt}</div>${r[1]=='c'?'<i class="tr"></i><i class="tr"></i>':''}</div>`}
function st_au(s,c){const{e,hi}=c;let b;
if(s.t=='cover')b=`<h1 class="ah">${e(s.sub)}</h1><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=refTxt(s,c,c.vtx);
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div>`;
else b=`<h2>${e(s.main)}</h2>${s.sub?`<div class="tt">${e(s.sub)}</div>`:''}`;
const A=temEl(s,c.th,'an'),L=parseInt(c.th.bg.slice(1),16),claro=(L>>16&255)*.3+(L>>8&255)*.59+(L&255)*.11>120;
return`<div class="fu${A?' an':''}${claro?' cl':''}">${'<i></i>'.repeat(A?8:1)}</div><i class="gr"></i>${temEl(s,c.th,'ca')?'<div class="gl"></div>':''}${temEl(s,c.th,'ct')?`<div class="cn">${c.num} / ${c.tot}</div>`:''}<div class="bd">${b}</div>`}
function st_su(s,c){const{e,hi}=c,hr=`<div class="gd g1"></div><div class="gd g2"></div><div class="gd g3"></div><div class="hr"><span>${e(c.t)}</span><span>${c.num} / ${c.tot}</span><i></i></div>`;
if(s.t=='cover')return hr+`<i class="sq"></i>${s.title?`<div class="st"><i></i>${e(s.title)}</div>`:''}<h1 class="sg">${e(s.sub)}</h1>`;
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
return`${c.t?`<div class="pill pa">${e(c.t)}</div>`:''}<div class="pill pb">${c.num} / ${c.tot}</div><div class="bd">${b}</div>`}
function st_fg(s,c){const{e}=c,jn=x=>x.replace(/[^\s<>]+-[^\s<>]+/g,'<span class="nq">$&</span>'),cn=`<div class="cn">${c.num} / ${c.tot}</div>`;
if(s.t=='cover')return CENA('')+'<i class="fgv"></i>'+naPlaca(`<h1 class="fh">${jn(e(s.sub))}</h1>`,`<div class="ft2">${jn(e(s.title))}</div>`)+cn;
if(s.t=='end')return CENA('')+'<i class="fgv"></i>'+naPlaca(`<h2 class="fh">${jn(e(s.main))}</h2>`,`<div class="ft2">${jn(e(s.sub))}</div>`)+cn;
return CENA('<i class="sb"></i>')+(s.t=='verse'?refTxt(s,c,jn(c.vtx)):`<div class="fx"><div class="vt ph">${jn(c.hi(s.text))}</div></div>`)+cn}
function st_cc(s,c){const{e,hi}=c,N=Math.max(1,+c.tot),gap=Math.min(22,Math.floor(560/N)),rl=Array.from({length:N},(_,i)=>`<i${i==c.u?' class="on"':''} style="margin-top:${i?gap:0}px"></i>`).join(''),
ac=t=>{t=String(t||'');let i=t.lastIndexOf(' ');if(i<0)i=t.indexOf('-');return i<0?e(t):e(t.slice(0,i+1))+'<em>'+e(t.slice(i+1))+'</em>'};let b;
if(s.t=='cover')b=`<h1>${ac(s.sub)}</h1><div class="sp">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="cd${temEl(s,c.th,'ve')&&temEl(s,c.th,'ca')?' hl':''}"><div class="cb">${e(s.ref)}</div><div class="vt">${c.vtx}</div></div>`;
else if(s.t=='phrase')b=`<div class="cd${temEl(s,c.th,'ve')&&temEl(s,c.th,'ca')?' hl':''}"><div class="vt ph">${/\*\*/.test(s.text)?hi(s.text):ac(s.text)}</div></div>`;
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
// linhas bem juntas: a letra passa da própria linha sem que falte espaço
const folga=(v,f)=>f*.3+(v._junta?Math.max(0,v._junta*f/2):0);
// altura que sobra para o texto: vai até as bordas do estilo, sem cobrir contador, cabeçalho nem painel
const FUNDO={se:925,cc:945};
function altura(sl,v,f){const e=raizes(sl).find(x=>x.contains(v));if(!e||sl.matches('.s-fg')||sl.matches('.s-bc.phrase:not(.sem-ci)'))return 0;const st=sl.className.match(/s-(\w+)/)[1],B=limites(sl),r=naTela(sl)(e.getBoundingClientRect());let b1=B[1]+12,b3=Math.min(B[3],FUNDO[st]||1040)-12;
  // não passa por cima dos logos que estão acima ou abaixo do texto
  sl.querySelectorAll('.lgs svg[data-m]').forEach(x=>{const q=caixaLogo(x.dataset.l,x.dataset.m.split(',').map(Number));if(q[0]>r[2]||q[2]<r[0])return;if(q[3]<400)b1=Math.max(b1,q[3]+16);else if(q[1]>680)b3=Math.min(b3,q[1]-16)});
  if(e.matches('.s-su .vc'))return b3-r[1];const R=st=='au'&&e.querySelector('.rf'),topo=st=='au'&&sl.querySelector('.cn')?Math.max(b1,naTela(sl)(sl.querySelector('.cn').getBoundingClientRect())[3]+14):b1;
  sl._faixa=[topo,b3];return b3-topo-(R?Math.min(120,refAu(f)*(lerZ(sl).ref||1))*1.2+f*(.62*vaoAu(f)+.06):r[3]-r[1]-v.offsetHeight/1)}
// texto grande sobe ou desce para usar todo o espaço livre, em vez de ficar preso ao meio
function centra(raiz){const v=raiz.querySelector('.vt'),e=v&&raizes(raiz).find(x=>x.contains(v));if(!e||raiz.matches('.s-fg'))return;if(e._topo!=null){e.style.top=e._topo;e._topo=null}const q=raiz._faixa;if(!q)return;const r=naTela(raiz)(e.getBoundingClientRect()),d=r[1]<q[0]?q[0]-r[1]:r[3]>q[1]?Math.max(q[0]-r[1],q[1]-r[3]):0;if(Math.abs(d)<1)return;e._topo=e.style.top;e.style.top=parseFloat(getComputedStyle(e).top)+d+'px'}
// maior letra que cabe, até o tamanho pedido; primeiro abre espaço, só depois diminui
function fit(v,alvo){const ph=v.classList.contains('ph'),raiz=v.closest('.sl'),sl=!ph&&!alvo&&v.closest('[style*="--vs"]');v.style.fontSize=v.style.maxHeight='';const g0=raiz.dataset.gr,cresce=g0==null||raiz._mexe,gi=raiz._mexe?raiz._gmin||0:+g0||0;gi?raiz.style.setProperty('--gr',gi):raiz.style.removeProperty('--gr');raiz._faixa=null;centra(raiz);let f=alvo||parseFloat(getComputedStyle(v).fontSize);if(ph){v.dataset.b0=f;f*=lerZ(raiz).text||1}
  const poe=()=>sl?sl.style.setProperty('--vs',f+'px'):v.style.fontSize=f+'px',ov=()=>v.scrollHeight>v.clientHeight+folga(v,f)||v.style.maxHeight&&v.scrollHeight>parseFloat(v.style.maxHeight)+Math.min(f*.3,40)+folga(v,f)-f*.3||v.scrollWidth>v.clientWidth+2;poe();raiz._max=false;if(!ov())return f;
  // com logo, o texto que ninguém aumentou não invade o espaço dele
  const pode=raiz._mexe||raiz.dataset.u||lerZ(raiz).text||!P||!logosDe(P.theme).q;
  const css=parseFloat(getComputedStyle(v).maxHeight)||0,abre=()=>{if(!pode)return;const h=altura(raiz,v,f);v.style.maxHeight=h>css?h+'px':''};abre();
  // o cartão do Aurora cresce junto com o texto
  if(pode&&cresce&&raiz.matches('.s-au'))for(let g=gi+.1;ov()&&g<1.01;g+=.1){raiz.style.setProperty('--gr',g.toFixed(1));abre()}
  if(ov()){raiz._max=true;f=Math.ceil(f);while(ov()&&f>20){f--;poe();if(raiz.matches('.s-au'))abre()}}return f}
const esc=x=>String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
