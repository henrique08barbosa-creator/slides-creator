/* ---- mover os textos direto no slide ----
   P.theme.mv[estilo][tipo] = {_:[x,y], sub:[x,y]} vale para todos os slides do tipo; slide.mv[estilo] vale só naquele.
   "_" é o conjunto (tudo o que precisa ficar alinhado); as outras chaves são o texto solto em relação ao conjunto. */
const BORDAS={ci:[60,104,1860,976],pp:[70,70,1850,1010],se:[80,80,1840,1000],ed:[60,104,1860,976]},bordaDe=sl=>sl.querySelector('.bd[data-rg]')?sl.querySelector('.bd[data-rg]').dataset.rg.split(',').map(Number):sl.matches('.s-au')?sl.querySelector('.gl')?naTela(sl)(sl.querySelector('.gl').getBoundingClientRect()).map((n,i)=>i<2?n+25:n-25):[80,70,1840,1010]:BORDAS[sl.className.match(/s-(\w+)/)[1]]||[40,24,1880,1056];
// até onde o texto pode ir: não cobre o cabeçalho, o painel de cor nem a casa
const TOPO={glow:112,po:112,su:126,ct:122,cc:126,pp:112,bc:60,fg:40};
function limites(sl){const st=sl.className.match(/s-(\w+)/)[1],B=[...bordaDe(sl)],pn=sl.querySelector('.pn'),hb=sl.querySelector('.hb');B[1]=hb?325:TOPO[st]||B[1];if(pn)B[0]=naTela(sl)(pn.getBoundingClientRect())[2]+30;if(st=='bc'&&!pn)B[2]=tipoDe(sl)=='end'?1300:1450;if(st=='fg')B[0]=sl.querySelector('.plc')?600:700;return B}
const ENFEITE='.vr,.mk,.qm,.or,.ru,.ln,.ul,.ar,.cd';
const doisN=v=>Array.isArray(v)&&v.length==2&&v.every(Number.isFinite)&&(v[0]||v[1])?v.map(n=>Math.max(-1900,Math.min(1900,Math.round(n)))):null;
function lugares(s,T){const st=T.st||'glow',m=s.mv?.[st]||T.mv?.[st]?.[s.t]||{},o={};for(const k of['_',...Object.keys(PAPEL[s.t]||{})]){const v=doisN(m[k]);if(v)o[k]=v}return o}
const lerM=sl=>JSON.parse(sl?.dataset.m||'{}');
const RAIZ='.bd,.vc,.vl,.sv,.se,.st,h1.g1,.sg,.bn,.hb,.tx,.plc,.fx',raizes=sl=>[...sl.querySelectorAll(RAIZ)].filter(e=>!e.parentElement.closest(RAIZ));
const naTela=sl=>{const O=sl.getBoundingClientRect(),z=O.width/1920||1;return r=>[(r.left-O.left)/z,(r.top-O.top)/z,(r.right-O.left)/z,(r.bottom-O.top)/z]};
// retângulo em volta dos textos, sem a folga de cima e de baixo da letra
function caixaDe(sl,els){const cx=naTela(sl),g=document.createRange();let R=null;for(const e of els){g.selectNodeContents(e);let rs=[...g.getClientRects()].filter(r=>r.width);if(!rs.length)rs=[e.getBoundingClientRect()];for(const q of rs){const r=cx(q),y=(r[3]-r[1])*.14;r[1]+=y;r[3]-=y;R=R?[Math.min(R[0],r[0]),Math.min(R[1],r[1]),Math.max(R[2],r[2]),Math.max(R[3],r[3])]:r}}return R}
const prende=(v,a,b)=>Math.max(Math.min(0,a),Math.min(Math.max(0,b),v));
// versículo ou frase levado para o lado fica mais estreito em vez de sair da tela
function estreita(raiz){const sl=raiz.querySelector('.sl'),vt=sl?.querySelector('.vt'),m=lerM(sl);if(!vt)return;const dx=(m._?.[0]||0)+(m.text?.[0]||0),e=raizes(sl).find(x=>x.contains(vt));if(!e)return;e._l??=e.style.left;e.style.width='';e.style.left=e._l;if(!dx)return;
  const cx=naTela(sl),r=cx(e.getBoundingClientRect()),B=limites(sl),W=r[2]-r[0],al=getComputedStyle(vt).textAlign,dir=Math.max(0,r[2]+dx-Math.max(B[2]-20,r[2])),esq=Math.max(0,Math.min(B[0]+20,r[0])-r[0]-dx),min=Math.max(0,W-Math.max(460,Math.min(1000,vt.textContent.length*2.2))),L=e.offsetLeft;
  if(al=='center'){const q=Math.min(min/2,Math.max(dir,esq));if(q){e.style.width=W-2*q+'px';e.style.left=L+q+'px'}}
  else if(al=='right'||al=='end'){const q=Math.min(min,esq);if(q){e.style.width=W-q+'px';e.style.left=L+q+'px'}}
  else{const q=Math.min(min,dir);if(q)e.style.width=W-q+'px'}}
function soltaLugar(raiz){const sl=raiz.querySelector('.sl');if(sl)[...sl.querySelectorAll('.sb,.vd,.bn span,.hb span'),...raizes(sl),...Object.keys(PAPEL[tipoDe(sl)]||{}).flatMap(k=>textosDe(sl,k))].forEach(e=>e.style.translate='')}
function posiciona(raiz){const sl=raiz.querySelector('.sl'),t=sl&&tipoDe(sl);if(!t)return;soltaLugar(raiz);const m=lerM(sl),real={};sl._m=real;if(!Object.keys(m).length)return;
  const B=limites(sl),anda=(e,x,y)=>{e.style.translate=x||y?`${x.toFixed(1)}px ${y.toFixed(1)}px`:''},plc=sl.querySelector('.plc'),todos=Object.keys(PAPEL[t]).flatMap(k=>textosDe(sl,k)),cai=e=>e.closest('.pn,.tb1,.tb2');
  let g=m._;if(g){const jun=todos.filter(e=>!e.closest('.pn')),R=plc?[885,370,1840,950]:caixaDe(sl,jun);if(!plc)sl.querySelectorAll(ENFEITE).forEach(e=>{const r=naTela(sl)(e.getBoundingClientRect());if(r[2]>r[0]){R[0]=Math.min(R[0],r[0]);R[1]=Math.min(R[1],r[1]);R[2]=Math.max(R[2],r[2]);R[3]=Math.max(R[3],r[3])}});const alt=sl.querySelector('.hb')?caixaDe(sl,jun.filter(e=>!e.closest('.hb')))||R:R,sb=sl.querySelector('.sb');
    // a placa anda para os lados, mas não sai do chão
    g=[prende(g[0],B[0]-R[0],B[2]-R[2]),plc?prende(g[1],-60,70):prende(g[1],B[1]-alt[1],B[3]-alt[3])];real._=g;
    for(const e of raizes(sl)){if(e.matches('.hb'))anda(e.querySelector('span'),g[0],0);else if(e.matches('.bn')){anda(e,0,g[1]);anda(e.querySelector('span'),g[0],0)}
      else if(e.closest('.pn')){const r=caixaDe(sl,textosDe(sl,'ref')),q=naTela(sl)(e.closest('.pn').getBoundingClientRect());anda(e,prende(g[0],q[0]+40-r[0],q[2]-30-r[2]),prende(g[1],q[1]+40-r[1],q[3]-40-r[3]))}else anda(e,...g)}
    if(sb)anda(sb,...g);sl.querySelectorAll('.vd').forEach(e=>anda(e,...g))}
  for(const k in PAPEL[t]){if(!m[k])continue;const els=textosDe(sl,k);if(!els.length)continue;const r=caixaDe(sl,els),c=cai(els[0]),q=c?naTela(sl)(c.getBoundingClientRect()):B,o=[prende(m[k][0],q[0]-r[0],q[2]-r[2]),els[0].closest('.hb')?0:prende(m[k][1],q[1]-r[1],q[3]-r[3])];real[k]=o;
    for(const e of els){const b=e.closest('.bn'),x0=b&&real._?real._[0]:0,y0=b&&real._?real._[1]:0;if(b){anda(b,0,y0+o[1]);anda(e,x0+o[0],0)}else if(e.closest('.hb'))anda(e,(real._?.[0]||0)+o[0],0);else if(raizes(sl).includes(e))anda(e,(real._?.[0]||0)+o[0],(real._?.[1]||0)+o[1]);else anda(e,...o)}}}

/* mouse */
const estMv=()=>P.theme.st||'glow',juntos=()=>!P.theme.solto?.[P.slides[sel].t],soMv=()=>!!P.slides[sel].mv?.[estMv()];
const temPar=()=>{const s=P.slides[sel],sl=$('pvw').querySelector('.sl');return Object.keys(PAPEL[s.t]).filter(k=>s[k]&&textosDe(sl,k).length).length>1};
function guardaMv(m){const s=P.slides[sel],st=estMv(),o={};for(const k in m)if(doisN(m[k]))o[k]=doisN(m[k]);const tem=Object.keys(o).length;
  if(soMv())s.mv={...s.mv,[st]:o};else{const a=JSON.parse(JSON.stringify(P.theme.mv||{}));(a[st]??={})[s.t]=o;if(!tem)delete a[st][s.t];if(!Object.keys(a[st]).length)delete a[st];if(Object.keys(a).length)P.theme.mv=a;else delete P.theme.mv}}
function alternaJuntos(){const t=P.slides[sel].t,o={...P.theme.solto};if(o[t])delete o[t];else o[t]=1;if(Object.keys(o).length)P.theme.solto=o;else delete P.theme.solto;save();molduraTexto()}
function guiasTexto(gs){const i=$('pvw').querySelector('.in'),u=1920/$('pvw').clientWidth;i.querySelectorAll('.lgg').forEach(x=>x.remove());gs.forEach(([v,n])=>{const g=document.createElement('div');g.className='lgg';g.style.cssText=v?`left:${n}px;top:0;width:${1.5*u}px;height:1080px`:`top:${n}px;left:0;height:${1.5*u}px;width:1920px`;i.append(g)})}
function pegaMover(e,k,clique){if(e.button)return;e.stopPropagation();if(!clique)e.preventDefault();logoSel='';molduraLogo();const alvoEl=e.currentTarget,s=P.slides[sel],sl0=$('pvw').querySelector('.sl'),junto=juntos()||!temPar(),ch=junto?'_':k,m0=lugares(s,P.theme),b0=m0[ch]||[0,0],u=1920/$('pvw').clientWidth,todos=Object.keys(PAPEL[s.t]).flatMap(x=>textosDe(sl0,x)),C=caixaDe(sl0,junto?todos:textosDe(sl0,k)),outra=junto?null:caixaDe(sl0,todos.filter(x=>!textosDe(sl0,k).includes(x)));
  let mexeu=false,quadro=0,novo=b0,gs=[];txtSel=k;if(k!=alvo){alvo=k;pintaLetras()}if(clique)molduraTexto();
  const pinta=()=>{quadro=0;const sl=$('pvw').querySelector('.sl');sl.dataset.m=JSON.stringify({...m0,[ch]:novo});if(s.t=='verse')sl.style.setProperty('--vs',(s.tz?.text?vsBase()*s.tz.text:P.theme.vs||52)+'px');acerta(sl.parentNode);molduraTexto('mover');guiasTexto(gs)};
  const move=v=>{if(v.pointerId!=e.pointerId)return;const px=(v.clientX-e.clientX)*u,py=(v.clientY-e.clientY)*u;if(!mexeu){if(Math.hypot(px,py)<4*u)return;mexeu=true;document.activeElement?.blur?.();getSelection().removeAllRanges()}
    const t=9*u;let x=b0[0]+px,y=b0[1]+py;gs=[];
    // ímã: lugar original, meio do slide e alinhamento com o outro texto
    const ix=[[0-b0[0]]],iy=[[0-b0[1]]];if(outra){for(const[a,b]of[[0,0],[2,2]])ix.push([outra[a]-C[b],outra[a]]);ix.push([(outra[0]+outra[2]-C[0]-C[2])/2,(outra[0]+outra[2])/2])}ix.push([960-(C[0]+C[2])/2,960]);iy.push([540-(C[1]+C[3])/2,540]);
    const im=(d,l,v)=>{const q=l.find(a=>Math.abs(d-a[0])<t);if(q&&q[1]!=null)gs.push([v,q[1]]);return q?q[0]:d};x=b0[0]+im(px,ix,1);y=b0[1]+im(py,iy,0);novo=[x,y];quadro||=requestAnimationFrame(pinta)};
  const fim=v=>{if(v.pointerId!=e.pointerId)return;removeEventListener('pointermove',move);removeEventListener('pointerup',fim);removeEventListener('pointercancel',fim);cancelAnimationFrame(quadro);
    if(mexeu){gs=[];pinta();const r=$('pvw').querySelector('.sl')._m;guardaMv({...m0,[ch]:r[ch]||[0,0]});fechaTam()}
    else if(clique&&alvoEl.isContentEditable&&alvoEl.isConnected){alvoEl.focus();const c=document.caretRangeFromPoint?.(v.clientX,v.clientY);if(c&&alvoEl.contains(c.startContainer)){const q=getSelection();q.removeAllRanges();q.addRange(c)}}
    else if(clique&&!alvoEl.isContentEditable)foca(k)};
  addEventListener('pointermove',move);addEventListener('pointerup',fim);addEventListener('pointercancel',fim)}
// texto parado: arrastar move, clicar edita; já editando, arrastar seleciona a palavra
function ligaMover(){const sl=$('pvw').querySelector('.sl'),t=P.slides[sel].t;for(const k in PAPEL[t])textosDe(sl,k).forEach(el=>{el.onpointerdown=e=>{const ed=el.closest('[contenteditable=true]');el._mv=e.pointerType=='mouse'&&!(ed&&ed==document.activeElement);if(el._mv)pegaMover(e,k,true)};el.onmousedown=e=>{if(el._mv)e.preventDefault()}})}
