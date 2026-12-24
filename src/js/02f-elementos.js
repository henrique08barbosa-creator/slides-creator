/* ---- elementos de cada estilo, que a pessoa liga e desliga por parte ----
   [chave, nome, onde vem ligado, onde pode ligar, só em 'q' versículo ou 'f' frase]; partes: c abertura, v versículos e frases, e obrigado
   P.theme.el = {estilo:{chave:'cv'}} guarda só o que mudou; slide.el = {estilo:{chave:0|1}} vale só naquele slide.
   No Aurora, cartão e animação continuam em P.theme.ca e P.theme.an. O desenho muda pelas classes sem-chave e com-chave. */
const ELEM={
glow:[['or','Brilho colorido','cve'],['le','Círculos','cv','cve','q'],['se','Seta','cve','cve','f'],['li','Linha ao lado do versículo','v','v','q'],['bl','Linha de baixo','e'],['no','Nome da palavra','cve'],['lc','Linha do alto','cve'],['ct','Contador','cve']],
ed:[['lh','Linhas de cima e de baixo','cve'],['tr','Traço colorido','cve','cve','f'],['li','Linha ao lado do versículo','v','v','q'],['no','Nome da palavra','cve'],['ct','Contador','cve']],
po:[['fa','Faixa colorida','cve','cve','q'],['tr','Traço colorido','v','v','f'],['no','Nome da palavra','cve'],['ct','Contador','cve']],
se:[['mo','Moldura','cve'],['as','Aspas','v','v','q'],['tr','Traço colorido','cve','cve','f'],['ct','Contador','cve']],
bc:[['pa','Painel colorido','cve'],['ci','Círculos','cve'],['an','Anel','ce'],['ct','Contador','cve']],
ci:[['ba','Barras de cinema','cve'],['tr','Traço','cve','cve','f'],['ct','Contador','cve']],
au:[['ca','Cartão de vidro','v','cve'],['an','Cores trocando devagar','','cve'],['ct','Contador','v','cve']],
su:[['gr','Linhas da grade','cve'],['qu','Quadrado','ce'],['tr','Traço colorido','cv','cv','f'],['no','Nome da palavra','cve'],['lc','Linha do alto','cve'],['ct','Contador','cve']],
pp:[['mo','Moldura','cve'],['tr','Traço colorido','cve'],['no','Nome da palavra','cve'],['ct','Contador','cve']],
ct:[['no','Nome da palavra','cve'],['ct','Contador','cve']],
fg:[['fo','Fogo','cve'],['ra','Raios no céu','cve'],['so','Sombra atrás do texto','cve'],['ct','Contador','cve']],
cc:[['ca','Cartão','v','cve'],['ve','Cartão vermelho','','cve'],['bo','Bolinhas','cve'],['no','Nome da palavra','cve'],['ct','Contador','cve']],
mt:[['mo','Montanhas','cve'],['cr','Cruz na montanha','cve'],['ar','Pinheiros','cve'],['me','Pinheiros se mexendo','','cve'],['so','Sol','cve'],['no','Nome da palavra','','cve'],['ct','Contador','','cve']],
jo:[['im','Gravura da abertura','c'],['lh','Linhas de cima e de baixo','cve'],['no','Nome da palavra','cve'],['ct','Número da página','cve']],
fo:[['fo','Formas coloridas','cve'],['cr','Cruz entre as formas','cve'],['no','Nome da palavra','','cve'],['ct','Contador','','cve']],
re:[['fa','Faixas','cve'],['no','Nome da palavra','','cve'],['ct','Contador','','cve']],
rv:[['li','Linhas do mapa','cve'],['ca','Caminho até a cruz','c'],['no','Nome da palavra','','cve'],['ct','Contador','','cve']]};
const letraDe=s=>s.t=='cover'?'c':s.t=='end'?'e':'v',elDe=(st,k)=>(ELEM[st]||[]).find(e=>e[0]==k);
// em que partes o elemento está ligado
function ondeEl(T,k){const st=T.st||'glow';if(st=='au'&&k=='ca')return{'1':'cv','-':''}[T.ca]??T.ca??'v';if(st=='au'&&k=='an')return{t:'cve'}[T.an]??T.an??'';return T.el?.[st]?.[k]??elDe(st,k)?.[2]??''}
// existe neste slide?
const cabeEl=(e,s)=>(e[3]||e[2]).includes(letraDe(s))&&!(e[4]=='q'&&s.t=='phrase'||e[4]=='f'&&s.t=='verse');
const temEl=(s,T,k)=>{const v=s.el?.[T.st||'glow']?.[k];return v!=null?!!v:ondeEl(T,k).includes(letraDe(s))};
const classesEl=(s,T)=>(ELEM[T.st||'glow']||[]).filter(e=>cabeEl(e,s)).map(e=>{const d=e[2].includes(letraDe(s)),v=temEl(s,T,e[0]);return d==v?'':(v?' com-':' sem-')+e[0]}).join('');

/* painel */
const NP={c:'Abertura',v:'Versículos',e:'Obrigado'};
const partesEl=e=>[...(e[3]||e[2])].filter(p=>!(p=='v'&&e[4]=='f'&&!P.slides.some(s=>s.t=='phrase')));
function caixaElementos(){const s=P.slides[sel],T=P.theme,st=T.st||'glow',so=!!s.el,B=(f,n,on)=>`<button class="${on?'on':''}" aria-pressed="${on}" onclick="${f}">${n}</button>`;
  const linhas=ELEM[st].filter(e=>so?cabeEl(e,s):partesEl(e).length).map(e=>{const[k,n]=e,v=ondeEl(T,k),ps=partesEl(e),lig=so?temEl(s,T,k):ps.some(p=>v.includes(p));
    return`<div class="el" data-el="${k}"><div class="eh"><span>${n}</span><button class="sw" role="switch" aria-checked="${lig}" aria-label="${n}" onclick="viraEl('${k}')"></button></div>${!so&&ps.length>1?`<div class="ab tres">${ps.map(p=>B(`parteEl('${k}','${p}')`,(v.includes(p)?'✓ ':'')+(p=='v'&&e[4]=='f'?'Frases':NP[p]),v.includes(p))).join('')}</div>`:''}</div>`}).join('');
  return`<h3>Elementos do estilo</h3><div class="ab peq">${B('soEl(false)','Todos os slides',!so)}${B('soEl(true)','Só este slide',so)}</div>${so?'<p class="mu" style="font-size:13px;margin:0 0 8px">O que você ligar ou desligar aqui muda só neste slide.</p>':''}${linhas}<div class="ab peq" style="margin-top:12px"><button onclick="todosEl(false)">Tirar tudo</button><button onclick="todosEl(true)">Padrão do estilo</button></div>`}
function poeEl(k,v){const T=P.theme,st=T.st||'glow',e=elDe(st,k);v=[...'cve'].filter(p=>v.includes(p)&&(e[3]||e[2]).includes(p)).join('');
  if(st=='au'&&k!='ct'){if(k=='an'){if(v)T.an=v;else delete T.an}else if(v=='v')delete T.ca;else T.ca=v||'-';return}
  const o=JSON.parse(JSON.stringify(T.el||{}));if(v==e[2]){if(o[st])delete o[st][k]}else(o[st]??={})[k]=v;if(o[st]&&!Object.keys(o[st]).length)delete o[st];if(Object.keys(o).length)T.el=o;else delete T.el}
const soma3=(a,b)=>[...'cve'].filter(p=>a.includes(p)||b.includes(p)).join('');
// o segundo só existe com o primeiro: ligar o segundo liga os dois, tirar o primeiro tira os dois
const PAR={cc:['ca','ve'],mt:['ar','me']};
function acompanha(k){const p=PAR[P.theme.st];if(!p)return;const[a,b]=p,c=ondeEl(P.theme,a),v=ondeEl(P.theme,b);if(k==b)poeEl(a,soma3(c,v));else if(k==a)poeEl(b,[...v].filter(p=>c.includes(p)).join(''))}
function fechaEl(){save();R()}
function parteEl(k,p){const v=ondeEl(P.theme,k);poeEl(k,v.includes(p)?v.replace(p,''):v+p);acompanha(k);fechaEl()}
function viraEl(k){const s=P.slides[sel],T=P.theme,st=T.st||'glow';
  if(s.el){const v=temEl(s,T,k)?0:1,g=s.el={...s.el,[st]:{...s.el[st],[k]:v}};const p=PAR[st];if(p){if(k==p[1]&&v)g[st][p[0]]=1;if(k==p[0]&&!v)g[st][p[1]]=0}}
  else{const ps=partesEl(elDe(st,k)),v=ondeEl(T,k);poeEl(k,ps.some(p=>v.includes(p))?'':elDe(st,k)[2]||ps.join(''));acompanha(k)}fechaEl()}
function soEl(v){const s=P.slides[sel];if(v==!!s.el)return;if(v)s.el={};else delete s.el;fechaEl()}
// a sombra do Chama fica: sem ela o texto some no céu
function todosEl(padrao){const s=P.slides[sel],T=P.theme,st=T.st||'glow';if(s.el){s.el={...s.el};if(padrao)delete s.el[st];else s.el[st]=Object.fromEntries(ELEM[st].filter(e=>e[0]!='so').map(e=>[e[0],0]))}
  else for(const e of ELEM[st])poeEl(e[0],padrao||e[0]=='so'?e[2]:'');fechaEl()}
// projetos antigos: "Decoração" do Moderno e cartão vermelho viram elementos
function elAntigo(){const T=P.theme,d=T.dc;for(const k of['ct','cc'])if(T.el?.[k]?.et===''){T.rs={[k]:'1a',...T.rs};delete T.el[k].et}if(d&&d!='full'){T.el={...T.el};T.el.glow={le:'',se:'',bl:'',...(d=='none'?{or:''}:{}),...T.el.glow};T.el.bc={an:'',...T.el.bc}}T.dc='full';if(T.cd=='hl')T.el={...T.el,cc:{ve:'v',...T.el?.cc}};delete T.cd}
