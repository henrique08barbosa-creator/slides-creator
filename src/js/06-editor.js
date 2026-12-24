/* ---- editor ---- */
// nome no alto dos slides: sem título na abertura, não aparece em nenhum
const nomeTopo=()=>P.slides[0]?.t=='cover'&&!String(P.slides[0].title||'').trim()?'':P.title;
function mount(b,s,T){const k=P?P.slides.indexOf(s):-1;b.innerHTML='<div class="in">'+(T?sh(s,T,0,6,s.t=='cover'?s.title:P?nomeTopo():''):sh(s,P.theme,k,P.slides.length,nomeTopo()))+'</div>';const i=b.firstChild;i.style.transform='scale('+b.clientWidth/1920+')';i.style.setProperty('--t0',-(performance.now()/1000%112)+'s');letras(i,s,T||P.theme);acerta(i);if(document.fonts&&document.fonts.status!='loaded')document.fonts.ready.then(()=>{if(i.isConnected)acerta(i)})}
function R(){fixVS();lugaresLogos();$('ti').value=P.title;$('es').innerHTML=`Estilo: <b>${nomeEstilo()}</b>`;thumbs();pvm();props();barra()}
function pvm(){mount($('pvw'),P.slides[sel]);ligaEdicao();ligaMover();ligaLogos();molduraTexto()}

/* edição direto no slide */
const editando=()=>document.activeElement?.closest?.('#pvw [contenteditable=true]');
const CAMPOS={cover:[['h1','sub'],['.tt,.t1,.st,.ft2,.sp,.bn span','title']],verse:[['.vt','text',1],['.kk,.bd>.rf,.fx>.rf,.ap,.rp,.cb,.hb span','ref']],phrase:[['.vt','text',1]],end:[['h2','main'],['.tt,.t1,.ft2,.sp','sub']]};
function ligaEdicao(){const r=$('pvw').querySelector('.sl'),s=P.slides[sel];
  CAMPOS[s.t].forEach(([q,k,rico])=>{const el=r.querySelector(q);if(!el)return;el.contentEditable='true';el.spellcheck=false;el.dataset.k=k;if(rico)el.dataset.rico=1;el.querySelectorAll('.rf').forEach(x=>x.contentEditable='false');
    el.onfocus=()=>{if(!s[k])el.textContent=''};
    el.oninput=()=>{if(k=='title'&&s.title==P.title)$('ti').value=P.title=lerTexto(el);muda(s,k,lerTexto(el));const c=$('pp').querySelector(`[data-c=${k}]`);if(c)c.value=s[k];acerta(r.parentNode);molduraTexto();clearTimeout(el.t);el.t=setTimeout(()=>k=='title'?thumbs():miniatura(s),250)};
    el.onpaste=e=>{e.preventDefault();document.execCommand('insertText',false,e.clipboardData.getData('text/plain').replace(/\s+/g,' '))};
    el.onkeydown=e=>{e.stopPropagation();if(e.key=='Escape'){txtSel='';el.blur()}else if(e.key=='Enter'){e.preventDefault();if(rico||k!='ref')document.execCommand('insertLineBreak');else el.blur()}else if((e.metaKey||e.ctrlKey)&&/^[biu]$/i.test(e.key)){e.preventDefault();if(rico&&/b/i.test(e.key))destaca()}};
    el.onblur=()=>setTimeout(()=>{if(P.slides[sel]!=s||editando())return;if(k=='ref')trocaRef(s);const o=P.theme.vs;fixVS();if(o!=P.theme.vs)thumbs();else miniatura(s);pvm()},0)});
  // partes que o estilo divide em dois blocos são editadas no painel
  if(!r.querySelector('[data-k=ref],[data-k=main],[data-k=sub]'))r.querySelectorAll('.vl,.sv,.tx,.end h1,.end .bn,.se').forEach(x=>{x.style.cursor='text';x.onclick=()=>foca(s.t=='end'?'main':'ref')})}
function lerTexto(el){const f=n=>n.nodeType==3?n.nodeValue:n.nodeType!=1||n.contentEditable=='false'?'':n.tagName=='BR'?'\n':[...n.childNodes].map(f).join('');
  const g=n=>[...n.childNodes].map(c=>c.nodeType==1&&c.tagName=='STRONG'?(f(c).trim()?'**'+f(c)+'**':f(c)):c.nodeType==1&&/^(DIV|P)$/.test(c.tagName)?'\n'+g(c):f(c)).join('');return g(el).replace(/\u00a0/g,' ').trim()}
function destaca(){const s=getSelection(),el=editando();if(!el||!el.dataset.rico||!s.rangeCount||s.isCollapsed){toast('Selecione no slide a palavra que quer destacar.');return}
  const r=s.getRangeAt(0),no=r.commonAncestorContainer,d=(no.nodeType==1?no:no.parentNode).closest('strong');
  if(d)d.replaceWith(...d.childNodes);else{const f=r.extractContents();f.querySelectorAll('strong').forEach(x=>x.replaceWith(...x.childNodes));const b=document.createElement('strong');b.append(f);r.insertNode(b);el.querySelectorAll('strong').forEach(x=>{if(!x.textContent)x.remove()});s.selectAllChildren(b)}
  el.normalize();el.oninput()}
function muda(s,k,v){s[k]=v;if(k=='text'){delete s.partes;if(v)s.warn='';clearTimeout(muda.t);if(s.t=='verse'&&s.b!=null&&s.acf&&v)muda.t=setTimeout(()=>{if(s.text&&s.text!=s.acf)guarda(rotulo(s.b,s.vs),s.text)},1500)}save()}
function cola(e){const s=P.slides[sel],t=e.clipboardData.getData('text/plain'),c=e.target;if(s.t!='verse'||c.selectionEnd-c.selectionStart<c.value.length&&c.value)return;e.preventDefault();c.value=limpaColado(t,s.b,s.vs);ed('text',c.value);props()}
const USFM='GEN EXO LEV NUM DEU JOS JDG RUT 1SA 2SA 1KI 2KI 1CH 2CH EZR NEH EST JOB PSA PRO ECC SNG ISA JER LAM EZK DAN HOS JOL AMO OBA JON MIC NAM HAB ZEP HAG ZEC MAL MAT MRK LUK JHN ACT ROM 1CO 2CO GAL EPH PHP COL 1TH 2TH 1TI 2TI TIT PHM HEB JAS 1PE 2PE 1JN 2JN 3JN JUD REV'.split(' ');
function linkBiblia(s,id,sigla){const c=s.vs[0][0],v=s.vs.filter(x=>x[0]==c).map(x=>x[1]);return`https://www.bible.com/pt/bible/${id}/${USFM[s.b]}.${c}.${v[0]}${v.length>1?'-'+v[v.length-1]:''}.${sigla}`}
function miniatura(s){const i=P.slides.indexOf(s),b=$('th').querySelectorAll('.bx')[i];if(b)mount(b,s)}
function foca(k){aba='s';props();const c=$('pp').querySelector(`[data-c=${k}]`);if(c){c.focus();c.select()}}
function trocaRef(s){const v=versoDe(s.ref||'');if(!v)return false;const limpo=!s.text||s.text==s.acf;Object.assign(s,{ref:v.ref,b:v.b,vs:v.vs,acf:v.acf,alt:''});delete s.partes;if(limpo){s.text=v.text;s.warn=''}save();return true}
function buscaRef(){const s=P.slides[sel];if(trocaRef(s)){fixVS();thumbs();pvm();props()}else if(s.ref)toast('Não encontrei essa referência. Tente algo como "João 3:16".')}

/* barra do slide */
function barra(){const s=P.slides[sel],vf=s.t=='verse'||s.t=='phrase',B=(t,f,l,x='')=>`<button title="${l}" aria-label="${l}" onmousedown="event.preventDefault()" onclick="${f}" ${x}>${t}</button>`,al=s.al||'',D=c=>c?'':'disabled';
  // sempre os mesmos botões, para a barra não mudar de lugar ao trocar de slide
  $('tb').innerHTML=B('Destacar','destaca()','Destacar a palavra selecionada (⌘B)',D(vf))
  +[['l','Esquerda'],['c','Centro'],['r','Direita']].map(([k,n])=>B(`<svg width="14" height="12" viewBox="0 0 16 14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M1 1h14M${{l:1,c:4,r:7}[k]} 5h8M1 9h14M${{l:1,c:4,r:7}[k]} 13h8"/></svg>`,`alinha('${k}')`,'Alinhar: '+n,al==k?'class="on"':'')).join('')
  +B('Dividir','divideSel()','Dividir este slide em dois',D(vf))+B('Juntar','juntaSel()','Juntar esta passagem em um slide só',D(faixa()))+B('Duplicar','dup()','Duplicar slide')+B('Excluir','rmSlide()','Excluir slide',D(P.slides.length>1))}
function alinha(k){const s=P.slides[sel];if(s.al==k)delete s.al;else s.al=k;save();miniatura(s);pvm();barra()}
function divideSel(){const s=P.slides[sel],d=dividirEmDois(s);if(d.length<2){toast('Este texto é curto demais para dividir.');return}if(s.t=='phrase'){const g=s.gr||Date.now();d.forEach(x=>x.gr=g)}P.slides.splice(sel,1,...d);save();R()}
// vizinhos do slide atual que são pedaços da mesma passagem
function faixa(){let a=sel,z=sel;const L=P.slides;while(a>0&&emendam(L[a-1],L[a]))a--;while(z<L.length-1&&emendam(L[z],L[z+1]))z++;return z>a?[a,z]:null}
function juntaSel(){const f=faixa();if(!f)return;const[a,z]=f;P.slides.splice(a,z-a+1,juntar(P.slides.slice(a,z+1)));sel=a;save();R();toast('Passagem em um slide só. Use Dividir para separar de novo.')}
const nomeEstilo=()=>STY.find(x=>x[0]==(P.theme.st||'glow'))?.[1]||'';
function abreEstilos(){const s=P.slides[sel];$('mt0').textContent='Estilo atual: '+nomeEstilo();$('mo').hidden=false;gradeEstilos($('eg2'),P.theme.st||'glow',s,k=>({...temaNovo(k),k:P.theme.k}),k=>{$('mo').hidden=true;settheme(k)})}
addEventListener('keydown',e=>{if($('ed').hidden||!$('pl').hidden)return;const m=e.metaKey||e.ctrlKey,campo=e.target.closest?.('input,textarea,select,[contenteditable=true]');
  if(e.key=='Escape'&&!$('mo').hidden){$('mo').hidden=true;return}if(m&&/^z$/i.test(e.key)&&!e.target.closest?.('[contenteditable=true]')){e.preventDefault();e.shiftKey?refaz():desfaz();return}
  if(campo)return;if(m&&/^d$/i.test(e.key)){e.preventDefault();dup()}else if(e.key=='ArrowDown'||e.key=='ArrowRight'){e.preventDefault();vai(sel+1)}else if(e.key=='ArrowUp'||e.key=='ArrowLeft'){e.preventDefault();vai(sel-1)}else if(e.key=='Backspace'||e.key=='Delete')rmSlide()});
function vai(i){if(i<0||i>=P.slides.length||i==sel)return;sel=i;txtSel='';[...$('th').querySelectorAll('.tb')].forEach((d,k)=>{d.classList.toggle('on',k==i);if(k==i)d.scrollIntoView({block:'nearest',inline:'nearest'})});pvm();props();barra()}
function thumbs(){const h=$('th');h.innerHTML='';const pl=i=>{const b=document.createElement('button');b.className='pl';b.textContent='+';b.title='Adicionar slide aqui';b.setAttribute('aria-label',b.title);b.onclick=()=>{document.querySelectorAll('.am').forEach(x=>x.remove());const m=document.createElement('div');m.className='am';m.innerHTML=`<button onclick="add(${i},'verse')">Versículo</button><button onclick="add(${i},'phrase')">Frase</button>`;b.after(m)};return b};
P.slides.forEach((s,i)=>{h.appendChild(pl(i));const d=document.createElement('div');d.className='tb'+(i==sel?' on':'');d.draggable=true;d.innerHTML=`<span>${i+1}</span><div class="bx"></div>`;
d.onclick=()=>vai(i);d.ondragstart=e=>e.dataTransfer.setData('t',i);d.ondragover=e=>e.preventDefault();d.ondrop=e=>{e.preventDefault();mv(+e.dataTransfer.getData('t'),i)};h.appendChild(d);mount(d.lastChild,s)});h.appendChild(pl(P.slides.length))}
function norm(){const k=P.slides.findIndex(s=>s.t=='end');if(k>=0&&k<P.slides.length-1)P.slides.push(P.slides.splice(k,1)[0])}
function mv(a,b){if(a==b)return;const x=P.slides.splice(a,1)[0];P.slides.splice(b,0,x);norm();sel=P.slides.indexOf(x);save();R()}
function add(i,t){const e=P.slides[P.slides.length-1].t=='end';i=Math.min(i,e?P.slides.length-1:P.slides.length);P.slides.splice(i,0,t=='verse'?{t,ref:'',text:''}:{t:'phrase',text:'Nova frase'});sel=i;save();R();foca(t=='verse'?'ref':'text')}
function dup(){P.slides.splice(sel+1,0,JSON.parse(JSON.stringify(P.slides[sel])));sel++;norm();save();R()}
function rmSlide(){if(P.slides.length<2)return;P.slides.splice(sel,1);sel=Math.min(sel,P.slides.length-1);save();R()}
function ed(k,v){const s=P.slides[sel];if(k=='title'&&s.title==P.title)$('ti').value=P.title=v;const topo=nomeTopo();clearTimeout(window.__vt);window.__vt=setTimeout(()=>{const o=P.theme.vs;fixVS();if(P.theme.vs!=o){save();thumbs();if(!editando())pvm()}},350);muda(s,k,v);nomeTopo()==topo?miniatura(s):thumbs();pvm()}
const lum=c=>{const n=parseInt(c.slice(1),16),f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(n>>16&255)+.7152*f(n>>8&255)+.0722*f(n&255)};
function th(k,v){P.theme[k]=k=='k'||k=='mg'?+v:v;if(k=='k'||k=='mg'||k=='ft')fixVS();if(k=='fk'){P.theme.fd=FN[v][0];P.theme.fb=FN[v][1]}if(k=='bg'&&P.theme.st!='fg'){P.theme.fg=lum(v)>.179?'#141416':'#F5F5F7';const fi=$('pp').querySelectorAll('input[type=color]')[1];if(fi)fi.value=P.theme.fg}save();thumbs();pvm()}
// no Retrô a faixa continua de um slide para o outro, então a troca corre de lado
function trocaAuto(v){if(v=='re'){if(P.tr!='slide'){P.tr='slide';P.trA=1}}else if(P.trA){P.tr='fade';delete P.trA}}
function settheme(v){trocaAuto(v);const{k,mg,dc,vm,rl,lg,tz,mv,solto,ca,an,ds,el,rs}=P.theme,tp=semCor(P.theme.tp);P.theme={...PAL[v],st:v,k,mg,dc,vm,...(ca?{ca}:{}),...(an?{an}:{}),...(ds?{ds}:{}),...(el?{el}:{}),...(rs?{rs}:{}),...(mv?{mv}:{}),...(solto?{solto}:{}),...(tz?{tz}:{}),...(tp?{tp}:{}),...(rl?{rl}:{}),...(lg?{lg}:{})};fimPlaca();save();R()}
const PALETAS=[['Brasa','#050505','#FFFFFF','#F0502F'],['Ouro','#101114','#F4F2EC','#E3A93B'],['Mar','#071A2B','#EAF6FF','#38BDF8'],['Oliveira','#12190F','#F1F4E8','#A3C76D'],['Vinho','#1E0A14','#FFF1F3','#E0567A'],['Noite','#0E0B24','#FFFFFF','#8B7BFF'],['Linho','#F3ECDF','#1E2B26','#C8553D'],['Neve','#FFFFFF','#15171C','#2563EB']];
function paleta(i){const[,bg,fg,ac]=PALETAS[i],{st,k,mg,dc,vm,cd,rl,lg,tz,mv,solto,ca,an,ds,el,rs}=P.theme,tp=semCor(P.theme.tp);P.theme=JSON.parse(JSON.stringify({st,k,mg,dc,vm,cd,tp,rl,lg,tz,mv,solto,ca,an,ds,el,rs,bg,fg,ac}));save();R()}
function ttl(v){const o=P.title;P.title=v;if(P.slides[0].t=='cover'&&P.slides[0].title==o)P.slides[0].title=v;save();thumbs();pvm()}
function vbox(s){if(s.t!='verse')return'';const lk=s.b!=null&&s.vs?`<div class="row"><a class="btn" target="_blank" rel="noopener" href="${linkBiblia(s,129,'NVI')}">Abrir na NVI</a><a class="btn" target="_blank" rel="noopener" href="${linkBiblia(s,1840,'NAA')}">Abrir na NAA</a></div>`:'';if(!s.acf)return lk;const same=s.text==s.acf;return lk+`<div class="rv" style="margin:12px 0;padding:12px;font-size:13px"><b>Bíblia embutida</b><div class="mu" style="margin:6px 0">${esc(s.acf)}</div>${same?'<span class="mu">O slide usa este texto.</span>':'<button onclick="setTxt(P.slides[sel].acf)">Usar este texto</button>'}${s.alt&&s.alt!=s.text?`<div class="mu" style="margin:10px 0 6px">Trecho do estudo que não confere:</div><div>${esc(s.alt)}</div><button style="margin-top:6px" onclick="setTxt(P.slides[sel].alt)">Usar este trecho</button>`:''}</div>`}
function setTxt(v){const s=P.slides[sel];s.text=v;s.warn='';fixVS();save();thumbs();pvm();props()}
const COL={glow:[['a3','Brilho claro'],['a2','Brilho médio']],ed:[['gl','Brilho do fundo'],['mu','Rótulos e contador']],po:[['on','Texto sobre a faixa']],se:[['ln','Moldura']],bc:[['on','Texto sobre o painel'],['sh','Formas e círculos']],ci:[['lb','Barras de cima e de baixo']],au:[['x2','Brilho rosa'],['x3','Brilho azul'],['gc','Cartão de vidro']],su:[['ln','Linhas da grade']],pp:[['ln','Moldura']],ct:[['a3','Início do degradê'],['a2','Segunda cor'],['gb','Fim do degradê']],mt:[['x2','Horizonte'],['x3','Montanhas da frente']],fo:[['x2','Azul das formas'],['x3','Amarelo das formas'],['a2','Verde das formas'],['a3','Rosa das formas']],re:[['a2','Segunda faixa'],['a3','Terceira faixa'],['x2','Quarta faixa']],rv:[['ln','Linhas do mapa']],cc:[['mu','Texto de apoio'],['ln','Bordas dos cartões'],['dt','Bolinhas inativas']]};
const ACL={glow:'Destaque',ed:'Destaque',po:'Faixa e barra',se:'Destaque',bc:'Painel de cor',ci:'Destaque',au:'Brilho roxo',su:'Quadrado e detalhes',pp:'Destaque',ct:'Cor do meio',fg:'Palavra em destaque',cc:'Vermelho coral',mt:'Referência e montanhas',jo:'Vermelho',fo:'Referência e formas',re:'Referência e primeira faixa',rv:'Destaque e caminho'};
const hx=n=>'#'+[16,8,0].map(s=>((n>>s)&255).toString(16).padStart(2,'0')).join('');
const mixc=(a,b,p)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=s=>Math.round(((A>>s)&255)*p+((B>>s)&255)*(1-p));return hx((f(16)<<16)|(f(8)<<8)|f(0))};
const DFN={mt:T=>({x2:mixc(T.ac,T.bg,.38),x3:mixc(T.ac,'#07080F',.12)}),fo:()=>({x2:'#2447D8',x3:'#FFC21A',a2:'#10906F',a3:'#F48FB8'}),re:T=>({a2:mixc(T.ac,T.bg,.74),a3:mixc(T.ac,T.bg,.5),x2:mixc(T.ac,T.bg,.28)}),rv:T=>({ln:mixc(T.ac,T.bg,.6)})};
function dflt(k,T){const n=DFN[T.st]?.(T)[k];if(n)return n;return{a3:mixc(T.ac,'#FFE6A8',.22),a2:mixc(T.ac,'#FFAA4A',.55),gl:T.ac,mu:T.st=='cc'?'#A1A1A1':mixc(T.fg,T.bg,.6),dt:'#3A3A3A',on:lum(T.ac)>.22?'#0B0B0D':'#FFFFFF',ln:T.st=='cc'?'#2A2A2A':T.fg,sh:T.bg,lb:'#000000',x2:mixc(T.ac,'#FF5FA2',.35),x3:mixc(T.ac,'#2DD4FF',.35),gc:T.fg,gb:T.bg,r1:'#19B7E6',r2:'#2F6FE0',wl:'#F3E4C4',rf:'#C8452F',hl:'#5B4FB5'}[k]}
function cols(T){const st=T.st||'glow',all=[...(st=='fg'?[['bg','Sombra do texto'],['fg','Texto'],['ac',ACL.fg]]:[['bg','Fundo'],['fg','Texto'],['ac',ACL[st]||'Destaque']]),...(COL[st]||[])];return all.map(a=>`<div><label style="margin:0 0 4px">${a[1]}</label><input type="color" value="${T[a[0]]||dflt(a[0],T)}" oninput="th('${a[0]}',this.value)"></div>`).join('')}

// Aurora: um tamanho só de cartão para todos os versículos e frases, o que serve ao texto que mais precisa
let grDe=new Map();
function fixGr(){delete P.theme.gr;grDe=new Map();if(P.theme.st!='au')return;const T={...P.theme},host=document.createElement('div');host.style.cssText='position:fixed;left:-99999px;top:0;width:1920px;height:1080px';document.body.appendChild(host);P.slides.forEach((s,i)=>{if(s.t!='verse'&&s.t!='phrase')return;host.innerHTML=sh(s,T,i,P.slides.length,nomeTopo());letras(host,s,T);acerta(host);grDe.set(s,+host.firstChild.style.getPropertyValue('--gr')||0)});host.remove();P.theme.gr=Math.max(0,...grDe.values())}
function fixVS(){if(!P)return;delete P.theme.gr;fixVS1();fixGr()}
function fixVS1(){const vs=P.slides.filter(s=>s.t=='verse');if(!vs.length){delete P.theme.vs;delete P.theme.vs0;P.theme.vo=0;return}
const T={...P.theme};delete T.vs;const host=document.createElement('div');host.style.cssText='position:fixed;left:-99999px;top:0;width:1920px;height:1080px';document.body.appendChild(host);
const el=s=>{host.innerHTML=sh(s,T,0,P.slides.length,nomeTopo());letras(host,s,T);if(!s.mv?.[T.st])estreita(host);return host.querySelector('.vt')};let best=1e9;const curtos=vs.filter(s=>(s.text||'').length<=450);
(curtos.length?curtos:vs).forEach(s=>{const v=el(s);if(!v)return;v.style.fontSize='';let f=parseFloat(getComputedStyle(v).fontSize);v.style.fontSize=f+'px';while(v.scrollHeight>v.clientHeight+folga(v,f)&&f>18){f-=2;v.style.fontSize=f+'px'}best=Math.min(best,f)});
host.remove();if(best>1e8)return;P.theme.vs0=best;vcount(Math.round(best*(P.theme.vm||1)))}
function vcount(sz){const vs=P.slides.filter(s=>s.t=='verse'&&!s.tz?.text&&(s.text||'').length<=450),T={...P.theme};delete T.vs;const host=document.createElement('div');host.style.cssText='position:fixed;left:-99999px;top:0;width:1920px;height:1080px';document.body.appendChild(host);let n=0;
vs.forEach(s=>{host.innerHTML=sh(s,T,0,P.slides.length,nomeTopo());letras(host,s,T);estreita(host);const v=host.querySelector('.vt');if(!v)return;if(fit(v,sz)<sz-1)n++});host.remove();P.theme.vs=sz;P.theme.vo=n}
const vsWarn=()=>P.theme.vo?`<p class="w" style="font-size:13px">${P.theme.vo} versículo(s) não cabem no tamanho escolhido; neles o texto fica um pouco menor.</p>`:'';

let aba='s';
const ABAS=[['s','Conteúdo'],['t','Texto'],['v','Visual'],['l','Logos']];
function props(){const s=P.slides[sel],T=P.theme;$('pp').innerHTML=`<div class="abas" role="tablist">${ABAS.map(([k,n])=>`<button role="tab" aria-selected="${aba==k}" class="${aba==k?'on':''}" onclick="aba='${k}';props()">${n}</button>`).join('')}</div>`+(aba=='s'?propsSlide(s):aba=='t'?propsTexto(s):aba=='v'?propsVisual(T):caixaLogos())}
// letra do texto escolhido, formato da referência e fonte geral
function propsTexto(s){return'<div id="lt">'+caixaLetras()+'</div>'+(s.t=='verse'?vsWarn()+caixaRef():'')+caixaGeral()}
function propsSlide(s){const f=(k,l,ta)=>`<label>${l}</label>${ta?`<textarea data-c="${k}" style="min-height:${k=='text'?170:70}px" oninput="ed('${k}',this.value)" ${k=='text'?'onpaste="cola(event)" onfocus="if(P.slides[sel].warn==\'acf\')this.select()"':''}>${esc(s[k])}</textarea>`:`<input data-c="${k}" value="${esc(s[k])}" oninput="ed('${k}',this.value)" ${k=='ref'?'onchange="buscaRef()" placeholder="Ex.: João 3:16"':''}>`}`;
  const F={cover:[['sub','Texto principal'],['title','Título da palavra',1]],verse:[['ref','Referência'],['text','Texto do versículo',1]],phrase:[['text','Frase',1]],end:[['main','Mensagem',1],['sub','Segunda linha']]}[s.t];
  return(s.warn=='acf'?'<p class="w">O estudo só tinha a referência, então usei a Bíblia embutida. Para usar a NVI ou a NAA, abra abaixo, copie e cole no campo de texto.</p>':s.warn=='idt'?'<p class="w">Reconheci este versículo só pelo texto. Confira a referência.</p>':'')+F.map(x=>f(...x)).join('')+vbox(s)}
function propsVisual(T){const S=(l,f,os,v)=>`<label>${l}</label><select onchange="${f}">${os.map(([k,n])=>`<option value="${k}"${k==v?' selected':''}>${n}</option>`).join('')}</select>`;return`${caixaElementos()}${T.st!='fg'?`<h3>Paletas</h3><div class="pa">${PALETAS.map((p,i)=>`<button title="${p[0]}" aria-label="Paleta ${p[0]}" onclick="paleta(${i})" style="background:linear-gradient(135deg,${p[1]} 50%,${p[3]} 50%)"></button>`).join('')}</div>`:''}
<h3>Cores</h3><div class="cg">${cols(T)}</div><button class="lg1" onclick="settheme(P.theme.st||'glow')">Restaurar cores do estilo</button>
<h3>Ajustes</h3>${T.st!='fg'?`<label>Margem dos lados</label><input type="range" min="60" max="260" step="10" value="${T.mg}" oninput="th('mg',this.value)">`:''}
${S('Troca entre os slides',"P.tr=this.value;delete P.trA;save()",[['fade','Suave (fade)'],['slide','Deslizando']],P.tr||'fade')}`}
// ferramentas do slide: na barra de cima quando cabem, senão embaixo do slide
function lugarBarra(){const t=$('tb'),cima=innerWidth>=1240;if(cima!=(t.parentNode==$('top')))cima?$('top').insertBefore(t,$('es')):$('pvw').after(t)}
lugarBarra();addEventListener('resize',lugarBarra);
