/* ---- tamanho de cada texto, puxado pelo canto direto no slide ----
   P.theme.tz = {'verse.ref':1.2} vale para todos os slides do mesmo tipo; slide.tz = {ref:1.2} vale só naquele.
   O texto dos versículos usa P.theme.vm (todos) e slide.tz.text (só um), sempre em relação a P.theme.vs0. */
const fatores=(s,T)=>{const z={};for(const k in PAPEL[s.t]){const n=+(s.tz?.[k]??T.tz?.[s.t+'.'+k]);if(n>0&&n!=1&&!(s.t=='verse'&&k=='text'))z[k]=Math.min(5,Math.max(.2,n))}return z};
const lerZ=sl=>JSON.parse(sl?.dataset.z||'{}'),tipoDe=sl=>Object.keys(PAPEL).find(t=>sl.classList.contains(t)),corpo=el=>parseFloat(getComputedStyle(el).fontSize);
const textosDe=(sl,k)=>[...sl.querySelectorAll(PAPEL[tipoDe(sl)]?.[k]?.[1]||'x')];
// faixa inclinada do Pôster, em fatias
const tiras=(e,cx)=>{const[a,b,c,d]=cx(e.getBoundingClientRect()),t=Math.tan(Math.PI/60),q=(c-a)*t,h=d-b-q,o=[];for(let x=a;x<c;x+=60)o.push([x,b+(c-x-60)*t,x+60,b+(c-x)*t+h]);return o};
// quanto os textos passam das bordas do estilo ou encostam uns nos outros
function aperto(sl,els){const O=sl.getBoundingClientRect(),z=O.width/1920||1,cx=r=>[(r.left-O.left)/z,(r.top-O.top)/z,(r.right-O.left)/z,(r.bottom-O.top)/z],st=sl.className.match(/s-(\w+)/)[1],L=bordaDe(sl);
  const fora=(r,b)=>Math.max(0,b[0]-r[0])+Math.max(0,b[1]-r[1])+Math.max(0,r[2]-b[2])+Math.max(0,r[3]-b[3]),meus=[],outros=[],w=document.createTreeWalker(sl,4),g=document.createRange();let n=0;
  while(w.nextNode()){const t=w.currentNode,p=t.parentElement;if(!t.data.trim()||p.closest('.lgs,svg,style'))continue;const meu=els.some(e=>e.contains(p)),cai=meu&&p.closest('.pn,.hb'),B=cai&&cx(cai.getBoundingClientRect());g.selectNodeContents(t);for(const q of g.getClientRects()){const r=cx(q),i=r[3]-r[1];r[1]+=i*.08;r[3]-=i*.1;(meu?meus:outros).push(r);n+=fora(r,L)+(B?fora(r,B):0)}}
  if(!els.some(e=>e.closest('.bn')))sl.querySelectorAll('.bn').forEach(e=>outros.push(...tiras(e,cx)));sl.querySelectorAll('.sq,.vd,.hd i,.hr i,.bl,.pill').forEach(e=>e.offsetWidth&&outros.push(cx(e.getBoundingClientRect())));
  // círculos do fundo, em fatias; enfeites que descem ou sobem com o texto também não podem sair
  if(st=='bc')sl.querySelectorAll(':scope>.sh').forEach(e=>{if(!e.offsetWidth)return;const[a,b,c,d]=cx(e.getBoundingClientRect()),R=(c-a)/2;for(let i=0;i<16;i++){const y=b+(d-b)*(i+.5)/16,q=Math.sqrt(Math.max(0,R*R-(y-b-R)**2));outros.push([a+R-q,y-R/16,a+R+q,y+R/16])}});
  sl.querySelectorAll('.ar,.or,.ru,.ln,.mk,.ul').forEach(e=>{if(!e.getBoundingClientRect().width)return;const r=cx(e.getBoundingClientRect());n+=fora(r,L);for(const o of outros)if(r[0]<o[2]&&r[2]>o[0]&&r[1]-14<o[3]&&r[3]+14>o[1])n+=20;if(e.matches('.ar')&&st=='glow')sl.querySelectorAll('.bl').forEach(b=>n+=Math.max(0,r[3]+10-cx(b.getBoundingClientRect())[1]))});
  for(const e of els)if(getComputedStyle(e).textAlign=='center')n+=Math.max(0,e.scrollWidth-e.clientWidth);
  for(const a of meus)for(const b of outros){const x=Math.min(a[2]+12,b[2])-Math.max(a[0]-12,b[0]),y=Math.min(a[3],b[3])-Math.max(a[1],b[1]);if(x>0&&y>0)n+=20+Math.min(x,y)}return n}
// aplica os tamanhos; um texto só cresce até onde cabe
function tamanhos(raiz){const sl=raiz.querySelector('.sl'),t=sl&&tipoDe(sl);if(!t||sl.matches('.s-fg'))return;const z=lerZ(sl);for(const k in PAPEL[t])textosDe(sl,k).forEach(e=>{if(e.matches('.vt,.fx>.rf'))return;const b=+(e.dataset.b0??=corpo(e)*(k=='ref'&&sl.dataset.rf?.[0]=='2'&&!e.matches('.bk,.cv,.bb,.hb span')?1.2:1));e.style.fontSize=b*(z[k]||1)+'px';if(z[k])e.style.whiteSpace=/\s/.test(e.textContent.trim())||e.closest('[data-rg]')?'':'nowrap'})}
function limitaTamanhos(raiz){const sl=raiz.querySelector('.sl'),t=sl&&tipoDe(sl);if(!t||sl.matches('.s-fg'))return;const z=lerZ(sl);for(const k in z){if(z[k]<=1)continue;const els=textosDe(sl,k).filter(e=>!e.matches('.vt,.fx>.rf'));if(!els.length)continue;
  const poe=f=>{els.forEach(e=>e.style.fontSize=e.dataset.b0*f+'px');fitTitulo(raiz)};poe(1);const base=aperto(sl,els)+10;poe(z[k]);if(aperto(sl,els)<=base)continue;let a=1,b=z[k];for(let i=0;i<7;i++){const m=(a+b)/2;poe(m);aperto(sl,els)<=base?a=m:b=m}poe(a)}}

/* moldura, cantos e escolha entre todos e só este */
let txtSel='';
const varios=()=>{const t=P.slides[sel].t;return P.slides.filter(x=>x.t==t).length>1},chaveT=k=>P.slides[sel].t+'.'+k,ehVs=k=>chaveT(k)=='verse.text';
const vsBase=()=>P.theme.vs0||P.theme.vs||52,soEle=k=>P.slides[sel].tz?.[k]!=null||soMv(),tamDe=k=>+(P.slides[sel].tz?.[k]??(ehVs(k)?P.theme.vm:P.theme.tz?.[chaveT(k)])??1);
const tamReal=k=>{const e=textosDe($('pvw').querySelector('.sl'),k)[0];return e?corpo(e)/(ehVs(k)?vsBase():+e.dataset.b0||corpo(e)):1};
function molduraTexto(mov){const i=$('pvw').querySelector('.in'),sl=i?.querySelector('.sl');if(!sl)return;i.querySelectorAll('.txx,.txb').forEach(x=>x.remove());const k=txtSel,s=P.slides[sel];if(!k||logoSel||!PAPEL[s.t][k])return;const els=textosDe(sl,k);if(!els.length)return;
  const u=1920/$('pvw').clientWidth,[a0,b0,c0,d0]=caixaDe(sl,els);let a=a0,b=b0,c=c0,d=d0;
  if(c-a<4||d-b<4)return;const p=8*u,m=9*u;a=Math.max(m,a-p);b=Math.max(m,b-p);c=Math.min(1920-m,c+p);d=Math.min(1080-m,d+p);
  const x=document.createElement('div');x.className='lgx txx';x.style.cssText=`left:${a}px;top:${b}px;width:${c-a}px;height:${d-b}px;--u:${u}px`;['cima','baixo','esq','dir'].forEach(q=>{const h=document.createElement('b');h.className=q;h.title='Arraste para mover';h.onpointerdown=e=>pegaMover(e,k);x.append(h)});['no','ne','so','se'].forEach(q=>{const h=document.createElement('i');h.className=q;h.title='Puxe para mudar o tamanho';h.onpointerdown=e=>pegaTexto(e,q);x.append(h)});i.append(x);
  const fem=k=='ref'||s.t=='phrase',B=(f,n,on)=>`<button class="${on?'on':''}" onclick="${f}">${n}</button>`,par=temPar(),h=mov=='mover'?'':mov?`<b>${Math.round(tamReal(k)*100)}%${mov=='max'?' · tamanho máximo':''}</b>`:'<button class="mx" title="Segure e arraste para mover">✥ Mover</button>'+(varios()?B('soEsteTexto(false)',k=='ref'?'Todas as referências':fem?'Todas as frases':'Todos os versículos',!soEle(k))+B('soEsteTexto(true)',fem?'Só esta':'Só este',soEle(k)):'')+(par?`<button title="Quando ligado, os textos deste slide andam juntos e continuam alinhados" aria-pressed="${juntos()}" onclick="alternaJuntos()">${juntos()?'☑':'☐'} Mover juntos</button>`:'')+(Math.abs(tamDe(k)-1)>.004||Object.keys(lugares(s,P.theme)).length?B('zeraTam()','↺ Original'):'');if(!h)return;
  const y=document.createElement('div');y.className='txb';y.style.setProperty('--u',u+'px');y.innerHTML=h;const mx=y.querySelector('.mx');if(mx)mx.onpointerdown=e=>pegaMover(e,k);y.onmousedown=e=>e.preventDefault();i.append(y);const A=y.offsetHeight,W=y.offsetWidth,g8=12*u;y.style.left=Math.max(m,Math.min(1920-m-W,a))+'px';
  // em cima do texto, embaixo ou acima de tudo: onde não cobrir outro texto
  const X=parseFloat(y.style.left),ot=Object.keys(PAPEL[s.t]).filter(q=>q!=k).flatMap(q=>textosDe(sl,q)).map(e=>caixaDe(sl,[e])).filter(r=>r&&r[2]-r[0]>4),livre=t=>t>=m&&t+A<=1080-m&&!ot.some(r=>r[0]<X+W&&r[2]>X&&r[1]-4<t+A&&r[3]+4>t),tudo=caixaDe(sl,Object.keys(PAPEL[s.t]).flatMap(q=>textosDe(sl,q)));
  y.style.top=([b-g8-A,d+g8,tudo[1]-2*g8-A,tudo[3]+2*g8].find(livre)??(b-g8-A>=m?b-g8-A:d+g8+A<=1080-m?d+g8:b+g8))+'px'}
function pegaTexto(e,q){if(e.button)return;e.preventDefault();e.stopPropagation();document.activeElement?.blur?.();const k=txtSel,cx=$('pvw').querySelector('.txx'),W=cx.offsetWidth,A=cx.offsetHeight,u=1920/$('pvw').clientWidth,f0=tamReal(k),meio=/center/.test(getComputedStyle(textosDe($('pvw').querySelector('.sl'),k)[0]).textAlign)?2:1,sx=q[1]=='e'?1:-1,sy=q[0]=='s'?1:-1;let mexeu=false,f=f0,quadro=0;
  // parágrafo quebra linha: a letra segue a distância do mouse, não a largura da caixa
  const par=!!textosDe($('pvw').querySelector('.sl'),k)[0]?.matches('.vt');
  const pinta=()=>{quadro=0;const sl=$('pvw').querySelector('.sl');sl._mexe=true;sl._gmin=ehVs(k)&&!soEle(k)?0:Math.max(0,...[...grDe].filter(([s])=>s!=P.slides[sel]).map(x=>x[1]));if(ehVs(k))sl.style.setProperty('--vs',vsBase()*f+'px');else sl.dataset.z=JSON.stringify({...lerZ(sl),[k]:f});acerta(sl.parentNode);molduraTexto(f>tamReal(k)*1.03?'max':true)};
  const move=v=>{if(v.pointerId!=e.pointerId)return;const dx=(v.clientX-e.clientX)*u*sx*meio,dy=(v.clientY-e.clientY)*u*sy;if(!mexeu&&Math.hypot(dx,dy)<3*u)return;mexeu=true;f=Math.max(.3,Math.min(4,f0*(par?Math.exp((dx/meio+dy)/620):1+(dx*W+dy*A)/(W*W+A*A))));quadro||=requestAnimationFrame(pinta)};
  const fim=v=>{if(v.pointerId!=e.pointerId)return;removeEventListener('pointermove',move);removeEventListener('pointerup',fim);removeEventListener('pointercancel',fim);cancelAnimationFrame(quadro);if(mexeu){pinta();guardaTam(k,tamReal(k),f0)}else molduraTexto()};
  addEventListener('pointermove',move);addEventListener('pointerup',fim);addEventListener('pointercancel',fim)}
function poeTam(k,f,so){const s=P.slides[sel],T=P.theme;if(f!=null)f=Math.round(f*1000)/1000;if(so){s.tz={...s.tz};if(f==null)delete s.tz[k];else s.tz[k]=f;if(!Object.keys(s.tz).length)delete s.tz}else if(ehVs(k))T.vm=f??1;else{T.tz={...T.tz};if(f==null||f==1)delete T.tz[chaveT(k)];else T.tz[chaveT(k)]=f;if(!Object.keys(T.tz).length)delete T.tz}}
function fechaTam(){fixVS();lugaresLogos();save();thumbs();pvm();if(aba=='t')props()}
function guardaTam(k,f,antes){
  // versículo longo, que já estava menor que os outros: muda só ele, sem encolher o resto
  if(antes&&ehVs(k)&&!soEle(k)&&varios()&&antes<tamDe(k)*.97&&f<=tamDe(k)*1.01){poeTam(k,f,true);toast('Este versículo é mais longo, então o tamanho mudou só nele.')}else poeTam(k,f,soEle(k));fechaTam()}
function zeraTam(){const k=txtSel;poeTam(k,1,P.slides[sel].tz?.[k]!=null);if(Object.keys(lugares(P.slides[sel],P.theme)).length){const m=lugares(P.slides[sel],P.theme);if(juntos())guardaMv({});else{delete m[k];guardaMv(m)}}fechaTam()}
function soEsteTexto(v){if(v==soEle(txtSel))return;const s=P.slides[sel],st=estMv(),m=lugares(s,P.theme);if(v){poeTam(txtSel,tamDe(txtSel),true);s.mv={...s.mv,[st]:m}}else{delete s.tz;delete s.mv}fechaTam()}
document.addEventListener('pointerdown',e=>{if(txtSel&&!e.target.closest?.('#pvw [data-k],.txx,.txb,#pp,#tb')){txtSel='';if(P&&!$('ed').hidden)molduraTexto()}});
// projetos antigos: o tamanho por slide e o tamanho geral viram o tamanho de cada texto
function tamNovo(){elAntigo();const T=P.theme,k=+T.k||1;if(k!=1){T.tz={...T.tz};for(const c of['cover.sub','cover.title','phrase.text','end.main','end.sub'])T.tz[c]=(T.tz[c]||1)*k;T.vm=(+T.vm||1)*k}T.k=1;
  P.slides.forEach(s=>{const f=+s.fs;if(f&&f!=1){s.tz={...s.tz};for(const c in PAPEL[s.t])if(c!='ref')s.tz[c]=+((s.tz[c]??(s.t=='verse'?T.vm:T.tz?.[s.t+'.'+c])??1)*f).toFixed(3)}delete s.fs})}
