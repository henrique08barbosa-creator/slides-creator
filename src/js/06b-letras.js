/* ---- fonte e espaçamento de cada texto, em todos os estilos ----
   P.theme.tp guarda por papel: {'verse.ref':{f:fonte,ls:espaço entre letras (em),lh:espaço entre linhas (x)}} */
const LETRAS={cz:{n:'Cartaz',f:'Cartaz',tit:-.015,txt:-.02},mc:{n:'Moderna compacta',f:"'Moderna Compacta'",tit:-.03,txt:-.025,st:'85%'},ge:{n:'Geométrica',f:'Geometrica',tit:-.045,txt:-.045}};
const PAPEL={cover:{sub:['Bem-vindos','h1'],title:['Título','.tt,.t1,.st,.ft2,.sp,.bn span']},verse:{ref:['Referência','.kk,.bd>.rf,.fx>.rf,.ap,.rp,.cb,.hb span,.bk,.cv,.bb'],text:['Versículo','.vt']},phrase:{text:['Frase','.vt']},end:{main:['Agradecimento','h1,h2,.st2,.bn span'],sub:['Segunda linha','.tt,.t1,.ft2,.sp']}};
function letras(raiz,s,T){const sl=raiz.querySelector('.sl');if(!sl||!T.tp)return;const z=sl.getBoundingClientRect().width/1920||1;
  // quanto o texto passa do próprio espaço ou da borda do slide
  const passa=el=>{const S=sl.getBoundingClientRect(),p=el.parentElement,fora=r=>Math.max(0,S.left-r.left,r.right-S.right,S.top-r.top,r.bottom-S.bottom)/z,lado=x=>x.clientWidth?Math.max(0,x.scrollWidth-x.clientWidth):0;return lado(el)+(p==sl?0:lado(p)+fora(p.getBoundingClientRect()))+fora(el.getBoundingClientRect())};
  for(const k in PAPEL[s.t]){const o=T.tp[s.t+'.'+k],F=o&&LETRAS[o.f];if(!o)continue;sl.querySelectorAll(PAPEL[s.t][k][1]).forEach(el=>{const vt=el.matches('.vt'),antes=vt?0:passa(el),c=getComputedStyle(el);let f=parseFloat(c.fontSize),b=parseFloat(c.letterSpacing)/f||0;const lh=parseFloat(c.lineHeight)/f||1.2,linhas=x=>Math.round(el.offsetHeight/(f*x)),n=linhas(lh),f0=f;
    if(F){const tit=k=='main'||s.t=='cover'&&k=='sub'||s.t=='phrase';b=tit?F.tit:k=='ref'&&c.textTransform=='uppercase'?.02:F.txt;el.style.fontFamily=F.f+',sans-serif';if(!(k=='ref'&&el.closest('.fx')))el.style.fontWeight=k=='ref'?700:tit?800:600;el.style.fontStyle='normal';if(F.st)el.style.fontStretch=F.st}
    if(F||o.ls)el.style.letterSpacing=(b+(o.ls||0)).toFixed(4)+'em';if(o.lh)el.style.lineHeight=(lh*o.lh).toFixed(3);
    if(o.u)el.style.textTransform=o.u;if(o.c){el.style.color=o.c;if(el.matches('.cv')){el.style.background='none';el.style.webkitTextFillColor=o.c}if(k=='ref')el.closest('.fx')?.style.setProperty('--trc',o.c)}
    // título não ganha linha nova por causa do espaçamento: a letra diminui um pouco
    if(!vt&&!el.closest('.s-fg,.fx'))while(f>22&&(passa(el)>antes+2||f>f0*.55&&linhas(lh*(o.lh||1))>n)){f-=2;el.style.fontSize=f+'px'}})}}
const fontesUsadas=()=>[...new Set([P.theme.st=='fg'?'ge':'',...Object.values(P.theme.tp||{}).map(o=>o.f)].filter(f=>LETRAS[f]))].map(f=>FONTX[f]).join('');

/* painel */
let alvo='text';
const mira=()=>{const s=P.slides[sel],p=PAPEL[s.t];return p[alvo]&&s[alvo]?alvo:s.t=='verse'?'text':Object.keys(p)[0]};
const escolhas=(v,extra='')=>`<option value="">Original do estilo</option>${extra}${Object.entries(LETRAS).map(([k,x])=>`<option value="${k}"${v==k?' selected':''}>${x.n}</option>`).join('')}`;
function caixaLetras(){const s=P.slides[sel],k=mira(),o=P.theme.tp?.[s.t+'.'+k]||{},p=PAPEL[s.t],ks=Object.keys(p).filter(x=>s[x]||x==k);
  const pl=P.theme.st=='fg'&&(s.t=='cover'||s.t=='end');return`${ks.length>1?`<div class="ab">${ks.map(x=>`<button class="${x==k?'on':''}" onclick="escolheTexto('${x}')">${p[x][0]}</button>`).join('')}</div>`:''}
<label>Fonte</label><select data-l="f" onchange="muda1('f',this.value)">${escolhas(o.f)}</select>
<label>Espaço entre as letras <b id="lsv">${rotLS(o.ls)}</b></label><input data-l="ls" type="range" min="-.1" max=".4" step=".01" value="${o.ls||0}" oninput="muda1('ls',+this.value)">
<label>Espaço entre as linhas <b id="lhv">${rotLH(o.lh)}</b></label><input data-l="lh" type="range" min=".7" max="1.8" step=".05" value="${o.lh||1}" oninput="muda1('lh',+this.value)">${pl?'':`<label>Letras</label><div class="abas">${[['','Original'],['uppercase','MAIÚSCULAS'],['none','Normais']].map(([v,n])=>`<button class="${(o.u||'')==v?'on':''}" onclick="muda1('u','${v}');pintaLetras()">${n}</button>`).join('')}</div><label>Cor deste texto</label><input data-l="c" type="color" value="${/^#[0-9a-f]{6}$/i.test(o.c)?o.c:P.theme.fg}" oninput="muda1('c',this.value)">`}
<p class="mu" style="font-size:13px;margin:10px 0">${s.t=='verse'?'Vale para todos os versículos.':s.t=='phrase'?'Vale para todas as frases.':'Vale para este texto.'}</p><button class="lg1" onclick="zeraLetra()">Voltar ao original</button>`}
const rotLS=v=>v?(v>0?'+':'')+Math.round(v*100):'normal',rotLH=v=>v&&v!=1?Math.round(v*100)+'%':'normal';
function pintaLetras(){const d=$('lt');if(d)d.innerHTML=caixaLetras()}
function muda1(q,v){const k=P.slides[sel].t+'.'+mira(),tp=P.theme.tp??={},o=tp[k]??={};if(!v||q=='lh'&&v==1)delete o[q];else o[q]=v;if(!Object.keys(o).length)delete tp[k];if(!Object.keys(tp).length)delete P.theme.tp;
  if(q=='ls')$('lsv').textContent=rotLS(v);if(q=='lh')$('lhv').textContent=rotLH(v);aplicaLetras()}
function aplicaLetras(){save();pvm();clearTimeout(aplicaLetras.t);aplicaLetras.t=setTimeout(()=>{fixVS();save();thumbs();if(!editando())pvm()},250)}
function zeraLetra(){const tp=P.theme.tp;if(tp){delete tp[P.slides[sel].t+'.'+mira()];if(!Object.keys(tp).length)delete P.theme.tp}pintaLetras();aplicaLetras()}
function fonteGeral(f){if(f=='-')return;const tp=P.theme.tp||{};for(const t in PAPEL)for(const k in PAPEL[t]){const o=tp[t+'.'+k]??={};if(f)o.f=f;else delete o.f;if(!Object.keys(o).length)delete tp[t+'.'+k]}if(Object.keys(tp).length)P.theme.tp=tp;else delete P.theme.tp;props();aplicaLetras()}
function caixaGeral(){const v=Object.keys(PAPEL).flatMap(t=>Object.keys(PAPEL[t]).map(k=>P.theme.tp?.[t+'.'+k]?.f||'')),ig=v.every(x=>x==v[0]);return`<h3>Fonte de todos os slides</h3><select data-l="geral" onchange="fonteGeral(this.value)">${escolhas(ig?v[0]:'',ig?'':'<option value="-" selected>Misturada</option>')}</select>`}
// clicar num texto do slide ou do painel escolhe qual texto os controles alteram
document.addEventListener('focusin',e=>{const k=e.target.dataset?.k||e.target.dataset?.c;if(!k||!P||$('ed').hidden||!e.target.closest('#pvw,#pp'))return;txtSel=k;logoSel='';if(aba=='l'&&e.target.closest('#pvw')){aba='t';props()}molduraLogo();molduraTexto();if(k!=alvo){alvo=k;pintaLetras()}});
function escolheTexto(k){alvo=txtSel=k;logoSel='';pintaLetras();molduraLogo();molduraTexto()}
// cor escolhida para um texto não passa para outro estilo ou paleta
function semCor(tp){const o={};for(const k in tp||{}){const{c,...r}=tp[k];if(Object.keys(r).length)o[k]=r}return Object.keys(o).length?o:null}
