/* ---- estado, histórico e telas ---- */
let P=null,sel=0;
const store=()=>{try{return JSON.parse(localStorage.getItem('gsc')||'{}')}catch(e){return{}}};
function save(){if(!P)return;P.up=Date.now();registra();try{const s=store();s[P.id]=P;localStorage.setItem('gsc',JSON.stringify(s))}catch(e){toast('Não consegui salvar neste navegador. Use "Salvar projeto".')}}

const H={u:[],r:[],a:'',t:0};
const foto=()=>JSON.stringify({title:P.title,slides:P.slides,theme:P.theme,tr:P.tr});
function zeraHist(){H.u=[];H.r=[];H.a=foto();H.t=0;botoesHist()}
function registra(){const f=foto();if(f==H.a)return;const n=Date.now();if(n-H.t>700||!H.u.length){H.u.push(H.a);if(H.u.length>80)H.u.shift()}H.a=f;H.t=n;H.r=[];botoesHist()}
function volta(de,para){if(!de.length)return;para.push(H.a);const f=de.pop();H.a=f;H.t=0;Object.assign(P,JSON.parse(f));sel=Math.min(sel,P.slides.length-1);save();botoesHist();R()}
const desfaz=()=>volta(H.u,H.r),refaz=()=>volta(H.r,H.u);
function botoesHist(){$('bu').disabled=!H.u.length;$('br').disabled=!H.r.length}

function show(n){['home','nw','ed'].forEach(x=>$(x).hidden=x!=n)}
function rec(){const s=Object.values(store()).sort((a,b)=>b.up-a.up);$('rec').innerHTML=s.length?s.map(p=>`<div class="it"><span onclick="openP('${p.id}')">${esc(p.title)} <small class="mu">· ${p.slides.length} slides</small></span><button onclick="delP('${p.id}',this)">Excluir</button></div>`).join(''):'<p class="mu">Nenhuma apresentação salva ainda.</p>'}
function delP(id,b){if(!b.dataset.a){b.dataset.a=1;b.textContent='Confirmar?';setTimeout(()=>{b.dataset.a='';b.textContent='Excluir'},3000);return}const s=store();delete s[id];try{localStorage.setItem('gsc',JSON.stringify(s))}catch(e){}rec()}
function toast(m){let t=$('toast');if(!t){t=document.createElement('div');t.id='toast';t.setAttribute('role','status');document.body.appendChild(t)}t.textContent=m;t.hidden=false;clearTimeout(t.k);t.k=setTimeout(()=>t.hidden=true,3500)}

/* nova apresentação */
let IT=null,estilo='r',dividirLongos=false;
const modo=()=>document.querySelector('[name=md]:checked').value;
function gradeEstilos(el,atual,slide,tema,ao,surpresa){el.innerHTML='';if(surpresa){const b=document.createElement('button');b.className='ec'+(atual=='r'?' on':'');b.innerHTML='<div class="bx sur">🎲</div><span>Sortear</span>';b.onclick=()=>ao('r');el.appendChild(b)}
  STY.forEach(([k,n])=>{const b=document.createElement('button');b.className='ec tb'+(k==atual?' on':'');b.innerHTML=`<div class="bx"></div><em>${n}</em>`;b.onclick=()=>ao(k);el.appendChild(b);mount(b.firstChild,slide,tema(k))})}
const temaNovo=k=>({...PAL[k],st:k,k:1,mg:100,dc:'full'});
function estilosNovo(){gradeEstilos($('sty'),estilo,{t:'cover',sub:'Bem-vindos',title:'Título da palavra'},temaNovo,k=>{estilo=k;[...$('sty').children].forEach((b,i)=>b.classList.toggle('on',(i?STY[i-1][0]:'r')==k))},1)}
function nw(){$('tt').value=$('tx').value='';$('tt').dataset.m='';$('rv').innerHTML='';IT=null;show('nw');estilosNovo();BIBP.then(()=>setTimeout(indice,300))}
$('tx').oninput=()=>{if(!$('tt').dataset.m)$('tt').value=tituloDe($('tx').value.split('\n').map(s=>s.trim())).t};$('tt').oninput=()=>$('tt').dataset.m=1;
async function gen(){const t=$('tx').value.trim();if(!t){toast('Cole a palavra primeiro.');$('tx').focus();return}await BIBP;if(!BIB){toast('Este navegador não abriu a Bíblia embutida. Atualize o navegador.');return}
  const r=parse(t);IT=r.items;if(!$('tt').value.trim())$('tt').value=r.title||'Nova palavra';revisa();$('rv').scrollIntoView({behavior:'smooth',block:'start'})}
const NOTA={idt:'reconhecido pelo texto',trad:'texto do seu estudo',parcial:'seu estudo traz só parte deste versículo',meu:'texto que você já usou antes',cap:'capítulo inteiro; marque se quiser nos slides',cit:'só citado; marque para incluir',longa:'passagem longa, só citada; marque para incluir',dentro:'já faz parte de outra passagem',man:'adicionado por você'};
function notaDe(v){if(v.warn=='inv')return'<span class="w">essa referência não existe na Bíblia; confira no estudo</span>';const n=[];if(v.nota)n.push(NOTA[v.nota]);if(v.warn=='idt')n.push(v.off?'<span class="w">parece este versículo; marque se for</span>':'<span class="w">confira se é este mesmo</span>');if(v.warn=='acf'&&v.nota!='man'&&!v.off)n.push('só a referência no estudo; texto da '+TRADS.find(x=>x[0]==trad)[1]);return n.join(' · ')}
const escolhidos=()=>IT.filter(x=>!x.off&&(x.t=='verse'||modo()=='p')).flatMap(x=>dividirLongos?dividir(x):[x]);
function revisa(){if(!IT)return;const p=modo()=='p',vis=IT.map((x,k)=>[x,k]).filter(([x])=>p||x.t=='verse'),n=escolhidos().length;
  $('rv').innerHTML=`<div class="rv"><b>${n?`${n+2} slides, contando abertura e encerramento`:'Nada marcado ainda'}</b><p class="mu" style="margin:4px 0 12px">Confira a lista e desmarque o que não quiser.</p>
  ${vis.map(([x,k])=>`<label class="ri${x.off?' of':''}"><input type="checkbox" ${x.off?'':'checked'} ${x.warn=='inv'?'disabled':''} onchange="IT[${k}].off=this.checked?0:1;revisa()"><span><b>${x.t=='verse'?esc(x.ref):x.kind=='topico'?'Tópico':'Frase'}</b> ${esc(x.text.length>120?x.text.slice(0,120)+'…':x.text)}${x.t=='verse'&&notaDe(x)?`<small>${notaDe(x)}</small>`:''}</span></label>`).join('')||'<p class="mu">Não achei nenhum versículo neste texto.</p>'}
  <form class="row" onsubmit="event.preventDefault();maisRef(this.r.value)"><input name="r" placeholder="Faltou algum? Ex.: Jo 3:16-18" style="flex:1;min-width:200px"><button>Adicionar versículo</button></form>
  <label>Quando o estudo só tiver a referência, usar</label><select onchange="trocaTrad(this.value);gen()">${TRADS.map(([k,n,d])=>`<option value="${k}"${k==trad?' selected':''}>${n} (${d})</option>`).join('')}</select>
  <label class="ck"><input type="checkbox" ${dividirLongos?'checked':''} onchange="dividirLongos=this.checked;revisa()"> Dividir passagens longas em vários slides (desmarcado: cada passagem fica em um só)</label>
  <div class="row"><button class="pri" onclick="fin()" ${n?'':'disabled'}>Criar slides</button></div></div>`}
function versoDe(txt){const r=refs(txt.trim().replace(/^[a-zà-ú]/,c=>c.toUpperCase()))[0];if(!r||r.inv)return null;const acf=arruma(r.vs.map(([c,v])=>vtext(r.b,c,v)).join(' '));const m=meuTexto(r.b,r.vs);return{t:'verse',ref:rotulo(r.b,r.vs),text:m?m.t:acf,acf,warn:m?'':'acf',b:r.b,vs:r.vs}}
function maisRef(t){const v=versoDe(t);if(!v){toast('Não encontrei essa referência. Tente algo como "João 3:16".');return}IT.push({...v,off:0,nota:'man',p:1e12});revisa()}
const limpaSlide=({p,off,nota,kind,sec,...s})=>s;
// guarda o texto do estudo (NVI, NAA…) para as próximas palavras
function aprende(){IT.forEach(x=>{if(x.t!='verse'||x.off||x.warn||x.nota=='meu'||x.text==x.acf||palavras(x.text).length<palavras(x.acf).length*.7)return;if(x.partes)x.vs.forEach((v,k)=>guarda(rotulo(x.b,[v]),x.partes[k]));else guarda(x.ref,x.text)})}
function fin(){aprende();const ti=$('tt').value.trim()||'Nova palavra',st=estilo=='r'?rnd():estilo;
  P={id:'p'+Date.now(),title:ti,tr:'fade',theme:temaNovo(st),slides:[{t:'cover',title:ti,sub:'Bem-vindos'},...escolhidos().map(limpaSlide),{t:'end',main:'Obrigado pela sua presença!',sub:''}]};sel=0;abre()}
function abre(){show('ed');zeraHist();fixVS();H.a=foto();save();R()}
function openP(id){P=store()[id];sel=0;if(P.theme.st=='fg'&&/^#0A(2A66|0A18)$/.test(P.theme.bg)){const{sh,ft,...t}=P.theme;P.theme={...t,...PAL.fg}}if(P.theme.st=='fg'&&P.theme.fg=='#FFFFFF'&&P.theme.ac=='#FFE373')Object.assign(P.theme,{fg:PAL.fg.fg,ac:PAL.fg.ac});P.slides.forEach(s=>{if(s.t=='end'){if(s.main=='Obrigado pela presença!')s.main='Obrigado pela sua presença!';if(s.sub=='Que Deus abençoe sua vida.')s.sub=''}});abre()}
function imp(i){const f=i.files[0];i.value='';if(!f)return;f.text().then(t=>{const p=JSON.parse(t);if(!Array.isArray(p.slides)||!p.slides.length||!p.theme)throw 0;P=p;P.id='p'+Date.now();sel=0;abre()}).catch(()=>toast('Este arquivo não é um projeto do Slides Creator.'))}

/* aplicativo instalável */
let pedido=null;addEventListener('beforeinstallprompt',e=>{e.preventDefault();pedido=e;$('inst').hidden=false});addEventListener('appinstalled',()=>$('inst').hidden=true);
function instalar(){if(pedido){pedido.prompt();pedido=null;$('inst').hidden=true}}
if((location.protocol=='https:'||location.hostname=='localhost')&&document.querySelector('link[rel=manifest]')&&'serviceWorker'in navigator)navigator.serviceWorker.register('sw.js').catch(()=>{});
