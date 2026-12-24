/* ---- fonte e espaçamento de cada texto, em todos os estilos ----
   P.theme.tp guarda por papel: {'verse.ref':{f:fonte,ls:espaço entre letras (em),lh:espaço entre linhas (x)}} */
const LETRAS={cz:{n:'Cartaz',f:'Cartaz',tit:-.015,txt:-.02},mc:{n:'Moderna compacta',f:"'Moderna Compacta'",tit:-.03,txt:-.025,st:'85%'},ge:{n:'Geométrica',f:'Geometrica',tit:-.045,txt:-.045},
 mo:{n:'Montserrat',f:'Montserrat',tit:-.035,txt:-.015},ou:{n:'Outfit',f:'Outfit',tit:-.025,txt:-.005},so:{n:'Sora',f:'Sora',tit:-.045,txt:-.025},in:{n:'Inter',f:'Inter',tit:-.045,txt:-.02},ma:{n:'Manrope',f:'Manrope',tit:-.045,txt:-.015},sg:{n:'Space Grotesk',f:"'Space Grotesk'",tit:-.045,txt:-.02},nu:{n:'Nunito',f:'Nunito',tit:-.02,txt:0},
 ar:{n:'Archivo',f:'Archivo',tit:-.045,txt:-.015},os:{n:'Oswald',f:'Oswald',tit:-.01,txt:0},an:{n:'Anton',f:'Anton',tit:0,txt:.005,u:1},
 pf:{n:'Playfair',f:"'Playfair Display'",tit:-.02,txt:0},lo:{n:'Lora',f:'Lora',tit:-.025,txt:-.005},bi:{n:'Bitter',f:'Bitter',tit:-.03,txt:-.01},ds:{n:'DM Serif',f:"'DM Serif Display'",tit:-.015,txt:.005,u:1}};
const GRUPOS=[['Modernas',['ge','mo','ou','so','in','ma','sg']],['Arredondada',['nu']],['Fortes',['ar','cz','mc','os','an']],['Com serifa',['pf','lo','bi','ds']]];
const PAPEL={cover:{sub:['Bem-vindos','h1'],title:['Título','.tt,.t1,.st,.ft2,.sp,.bn span']},verse:{ref:['Referência','.kk,.bd>.rf,.fx>.rf,.ap,.rp,.cb,.hb span,.bk,.cv,.bb'],text:['Versículo','.vt']},phrase:{text:['Frase','.vt']},end:{main:['Agradecimento','h1,h2,.st2,.bn span'],sub:['Segunda linha','.tt,.t1,.ft2,.sp']}};
function letras(raiz,s,T){const sl=raiz.querySelector('.sl');if(!sl||!T.tp)return;const z=sl.getBoundingClientRect().width/1920||1;
  // quanto o texto passa do próprio espaço ou da borda do slide
  const passa=el=>{const S=sl.getBoundingClientRect(),p=el.parentElement,fora=r=>Math.max(0,S.left-r.left,r.right-S.right,S.top-r.top,r.bottom-S.bottom)/z,lado=x=>x.clientWidth?Math.max(0,x.scrollWidth-x.clientWidth):0;return lado(el)+(p==sl?0:lado(p)+fora(p.getBoundingClientRect()))+fora(el.getBoundingClientRect())};
  for(const k in PAPEL[s.t]){const o=T.tp[s.t+'.'+k],F=o&&LETRAS[o.f];if(!o)continue;sl.querySelectorAll(PAPEL[s.t][k][1]).forEach(el=>{const vt=el.matches('.vt'),antes=vt?0:passa(el),c=getComputedStyle(el);let f=parseFloat(c.fontSize),b=parseFloat(c.letterSpacing)/f||0;const lh=parseFloat(c.lineHeight)/f||1.2,linhas=x=>Math.round(el.offsetHeight/(f*x)),n=linhas(lh),f0=f;
    if(F){const tit=k=='main'||s.t=='cover'&&k=='sub'||s.t=='phrase';b=tit?F.tit:k=='ref'&&c.textTransform=='uppercase'?.02:F.txt;el.style.fontFamily=F.f+',sans-serif';if(!(k=='ref'&&el.closest('.fx')))el.style.fontWeight=k=='ref'?700:tit?800:o.f in FONTX&&!'cz mc ge'.includes(o.f)||F.u||'in ma ar'.includes(o.f)?500:600;if(F.u)el.style.fontWeight=400;el.style.fontVariantNumeric='lining-nums';el.style.fontStyle='normal';if(F.st)el.style.fontStretch=F.st}
    if(o.w)el.style.fontWeight=o.w=='n'?400:k=='main'||s.t=='cover'&&k=='sub'||s.t=='phrase'?800:700;if(vt&&o.lh){el.style.overflow='visible';el._junta=lh*(1-o.lh)}
    if(F||o.ls)el.style.letterSpacing=(b+(o.ls||0)).toFixed(4)+'em';if(o.lh)el.style.lineHeight=(lh*o.lh).toFixed(3);
    if(o.u)el.style.textTransform=o.u;if(o.c){el.style.color=o.c;if(el.matches('.cv')){el.style.background='none';el.style.webkitTextFillColor=o.c}if(k=='ref')el.closest('.fx')?.style.setProperty('--trc',o.c)}
    // título não ganha linha nova por causa do espaçamento: a letra diminui um pouco
    if(!vt&&!el.closest('.s-fg,.fx'))while(f>22&&(passa(el)>antes+2||f>f0*.55&&linhas(lh*(o.lh||1))>n)){f-=2;el.style.fontSize=f+'px'}})}}
const fontesUsadas=()=>[...new Set([{fg:'ge',mt:'mc',re:'mc',jo:'pf',fo:'so',rv:'sg'}[P.theme.st]||'',...Object.values(P.theme.tp||{}).map(o=>o.f)].filter(f=>FONTX[f]))].map(f=>FONTX[f]).join('');

/* painel */
let alvo='text';
const mira=()=>{const s=P.slides[sel],p=PAPEL[s.t];return p[alvo]&&s[alvo]?alvo:s.t=='verse'?'text':Object.keys(p)[0]};
const escolhas=(v,extra='')=>`<option value="">Original do estilo</option>${extra}${GRUPOS.map(([g,ks])=>`<optgroup label="${g}">${ks.map(k=>`<option value="${k}"${v==k?' selected':''}>${LETRAS[k].n}</option>`).join('')}</optgroup>`).join('')}`;
// setas ao lado da lista: passam pelas fontes uma a uma, vendo no slide
const comSetas=x=>`<div class="sts"><button aria-label="Fonte anterior" onclick="passaFonte(this,-1)">‹</button>${x}<button aria-label="Próxima fonte" onclick="passaFonte(this,1)">›</button></div>`;
function passaFonte(b,d){const x=b.parentNode.querySelector('select'),n=x.options.length,q=x.dataset.l;let i=x.selectedIndex;do i=(i+d+n)%n;while(x.options[i].value=='-');x.selectedIndex=i;x.onchange();$('pp').querySelector(`select[data-l=${q}]`)?.parentNode.children[d<0?0:2].focus()}
// controle das linhas: -100 a 100 no painel, de meia linha a três linhas
const deLH=v=>Math.round((v<0?1+v/200:1+v/50)*1000)/1000,paraLH=l=>!l||l==1?0:Math.round(l<1?(l-1)*200:(l-1)*50);
const PESOS=[['','Original'],['n','Normal'],['b','Negrito']];
function caixaLetras(){const s=P.slides[sel],k=mira(),o=P.theme.tp?.[s.t+'.'+k]||{},p=PAPEL[s.t],ks=Object.keys(p).filter(x=>s[x]||x==k);
  const pl=P.theme.st=='fg'&&(s.t=='cover'||s.t=='end');return`${ks.length>1?`<div class="ab">${ks.map(x=>`<button class="${x==k?'on':''}" onclick="escolheTexto('${x}')">${p[x][0]}</button>`).join('')}</div>`:''}
<label>Fonte</label>${comSetas(`<select data-l="f" onchange="muda1('f',this.value)">${escolhas(o.f)}</select>`)}
<label>Peso da letra</label><div class="abas">${PESOS.map(([v,n])=>`<button class="${(o.w||'')==v?'on':''}"${v=='b'?' style="font-weight:800"':''} onclick="muda1('w','${v}');pintaLetras()">${n}</button>`).join('')}</div>
<label>Espaço entre as letras <b id="lsv">${rotLS(o.ls)}</b></label><input data-l="ls" type="range" min="-.1" max=".4" step=".01" value="${o.ls||0}" oninput="muda1('ls',+this.value)">
<label>Espaço entre as linhas <b id="lhv">${rotLH(o.lh)}</b></label><input data-l="lh" type="range" min="-100" max="100" step="1" value="${paraLH(o.lh)}" oninput="muda1('lh',deLH(+this.value))">${temDist()?`<label>Distância entre ${s.t=='verse'?'a referência e o versículo':'os dois textos'} <b id="dsv">${rotLS(P.theme.ds?.[s.t]/100)}</b></label><input data-l="ds" type="range" min="-150" max="450" step="2" value="${P.theme.ds?.[s.t]||0}" oninput="mudaDist(+this.value)">`:''}${pl?'':`<label>Letras</label><div class="abas">${[['','Original'],['uppercase','MAIÚSCULAS'],['none','Normais']].map(([v,n])=>`<button class="${(o.u||'')==v?'on':''}" onclick="muda1('u','${v}');pintaLetras()">${n}</button>`).join('')}</div><label>Cor deste texto</label><input data-l="c" type="color" value="${/^#[0-9a-f]{6}$/i.test(o.c)?o.c:P.theme.fg}" oninput="muda1('c',this.value)">`}
<p class="mu" style="font-size:13px;margin:10px 0">${s.t=='verse'?'Vale para todos os versículos.':s.t=='phrase'?'Vale para todas as frases.':'Vale para este texto.'}</p><button class="lg1" onclick="zeraLetra()">Voltar ao original</button>`}
const rotLS=v=>v?(v>0?'+':'')+Math.round(v*100):'normal',rotLH=v=>v&&v!=1?Math.round(v*100)+'%':'normal';
function pintaLetras(){const d=$('lt');if(d)d.innerHTML=caixaLetras()}
function muda1(q,v){const k=P.slides[sel].t+'.'+mira(),tp=P.theme.tp??={},o=tp[k]??={};if(!v||q=='lh'&&v==1)delete o[q];else o[q]=v;if(!Object.keys(o).length)delete tp[k];if(!Object.keys(tp).length)delete P.theme.tp;
  if(q=='ls')$('lsv').textContent=rotLS(v);if(q=='lh')$('lhv').textContent=rotLH(v);aplicaLetras()}
function aplicaLetras(){save();pvm();clearTimeout(aplicaLetras.t);aplicaLetras.t=setTimeout(()=>{fixVS();save();thumbs();if(!editando())pvm()},250)}
// distância entre os dois textos, em pontos do slide, igual em todos os slides do tipo
function mudaDist(v){const t=P.slides[sel].t,d={...P.theme.ds};if(v)d[t]=v;else delete d[t];if(Object.keys(d).length)P.theme.ds=d;else delete P.theme.ds;$('dsv').textContent=rotLS(v/100);aplicaLetras()}
function parDist(sl){const t=tipoDe(sl),ks=Object.keys(PAPEL[t]||{});if(ks.length<2||sl.querySelector('.plc'))return null;const p=ks.map(k=>textosDe(sl,k).filter(e=>e.textContent.trim()));if(!p[0].length||!p[1].length)return null;const c=p.map(e=>caixaDe(sl,e));const[a,b]=c[0][1]<c[1][1]?[0,1]:[1,0];
  // lado a lado não tem distância para mudar
  if(c[b][1]<c[a][3]-(c[a][3]-c[a][1])*.5||t=='verse'&&sl.querySelector('.pn,.sv'))return null;return{cima:p[a],baixo:p[b]}}
const temDist=()=>{const sl=$('pvw').querySelector('.sl');return!!sl&&(P.theme.ds?.[P.slides[sel].t]!=null||!!parDist(sl))};
function distancia(raiz){const sl=raiz.querySelector('.sl');if(!sl)return;(sl._ds||[]).forEach(e=>e.style.marginTop=e.style.marginBottom='');sl._ds=[];const v=+sl.dataset.d;if(!v||sl.querySelector('.fx'))return;const p=parDist(sl);if(!p)return;
  // sobe do texto de baixo até o bloco que só tem ele
  let e=p.baixo[0];while(e.parentElement!=sl&&!p.cima.some(x=>e.parentElement.contains(x)))e=e.parentElement;const m=parseFloat(getComputedStyle(e).marginTop)||0,mede=()=>aperto(sl,p.baixo)+aperto(sl,p.cima),vao=()=>caixaDe(sl,p.baixo)[1]-caixaDe(sl,p.cima)[3],base=mede()+6;sl._ds=[e];
  // bloco preso embaixo (Suíço) anda pela margem de baixo
  const v0=vao();e.style.marginTop=m-20+'px';const preso=Math.abs(vao()-v0)<2,mb=parseFloat(getComputedStyle(e).marginBottom)||0;e.style.marginTop='';
  const poe=q=>preso?e.style.marginBottom=mb-q+'px':e.style.marginTop=m+q+'px',cabe=q=>{poe(q);return mede()<=base&&vao()>=4};if(cabe(v))return;let a=0,b=v;for(let i=0;i<8;i++){const q=(a+b)/2;cabe(q)?a=q:b=q}poe(a)}
function zeraLetra(){if(P.theme.ds){delete P.theme.ds[P.slides[sel].t];if(!Object.keys(P.theme.ds).length)delete P.theme.ds}const tp=P.theme.tp;if(tp){delete tp[P.slides[sel].t+'.'+mira()];if(!Object.keys(tp).length)delete P.theme.tp}pintaLetras();aplicaLetras()}
function fonteGeral(f){if(f=='-')return;const tp=P.theme.tp||{};for(const t in PAPEL)for(const k in PAPEL[t]){const o=tp[t+'.'+k]??={};if(f)o.f=f;else delete o.f;if(!Object.keys(o).length)delete tp[t+'.'+k]}if(Object.keys(tp).length)P.theme.tp=tp;else delete P.theme.tp;props();aplicaLetras()}
function caixaGeral(){const v=Object.keys(PAPEL).flatMap(t=>Object.keys(PAPEL[t]).map(k=>P.theme.tp?.[t+'.'+k]?.f||'')),ig=v.every(x=>x==v[0]),w=Object.keys(PAPEL).flatMap(t=>Object.keys(PAPEL[t]).map(k=>P.theme.tp?.[t+'.'+k]?.w||''));return`<h3>Fonte e peso de todos os slides</h3>${comSetas(`<select data-l="geral" onchange="fonteGeral(this.value)">${escolhas(ig?v[0]:'',ig?'':'<option value="-" selected>Misturada</option>')}</select>`)}<div class="abas" style="margin-top:8px">${PESOS.map(([p,n])=>`<button class="${w.every(x=>x==p)?'on':''}"${p=='b'?' style="font-weight:800"':''} onclick="pesoGeral('${p}')">${n}</button>`).join('')}</div>`}
function pesoGeral(w){const tp=P.theme.tp||{};for(const t in PAPEL)for(const k in PAPEL[t]){const o=tp[t+'.'+k]??={};if(w)o.w=w;else delete o.w;if(!Object.keys(o).length)delete tp[t+'.'+k]}if(Object.keys(tp).length)P.theme.tp=tp;else delete P.theme.tp;props();aplicaLetras()}
// clicar num texto do slide ou do painel escolhe qual texto os controles alteram
document.addEventListener('focusin',e=>{const k=e.target.dataset?.k||e.target.dataset?.c;if(!k||!P||$('ed').hidden||!e.target.closest('#pvw,#pp'))return;txtSel=k;logoSel='';if(aba=='l'&&e.target.closest('#pvw')){aba='t';props()}molduraLogo();molduraTexto();if(k!=alvo){alvo=k;pintaLetras()}});
function escolheTexto(k){alvo=txtSel=k;logoSel='';pintaLetras();molduraLogo();molduraTexto()}
// cor escolhida para um texto não passa para outro estilo ou paleta
function semCor(tp){const o={};for(const k in tp||{}){const{c,...r}=tp[k];if(Object.keys(r).length)o[k]=r}return Object.keys(o).length?o:null}
