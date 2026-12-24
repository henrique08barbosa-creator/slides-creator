/* ---- exportação ---- */
const slug=()=>(P.title||'apresentacao').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'apresentacao';
async function dl(n,c,m){try{const d=typeof claude!='undefined'?await claude.use('downloads'):null;if(d){await d.save({filename:n,data:c});toast('Salvo: '+n);return}}catch(e){if(e&&e.code=='declined')return;toast('Não foi possível baixar: '+((e&&e.message)||'erro'));return}
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([c],{type:m}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
const PCSS2=`@@include(css/apresentacao.css)@@`;
const NAV=`@@include(js/apresentacao.js)@@`;
function exportHTML(ini=0){const host=document.createElement('div');host.style.cssText='position:fixed;left:-99999px;top:0;width:1920px;height:1080px';document.body.appendChild(host);
const pgs=P.slides.map((s,k)=>{host.innerHTML=sh(s,P.theme,k,P.slides.length,nomeTopo());letras(host,s,P.theme);acerta(host);return`<section class="pg"><div class="sw"><div class="sc">${host.innerHTML}</div></div></section>`}).join('');host.remove();
let m='';for(let w=300;w<=2600;w+=20)m+=`@media(min-width:${w}px){.sc{transform:scale(${(w/1920).toFixed(4)})}}`;for(let hh=200;hh<=1500;hh+=12)m+=`@media(min-aspect-ratio:16/9) and (min-height:${hh}px){.sc{transform:scale(${(hh*16/9/1920).toFixed(4)})}}`;
return`<!doctype html><html lang="pt-BR" style="--pb:${P.theme.bg}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><title>${esc(P.title||'Apresentação')}</title><style>${FONTCSS}${fontesUsadas()}${SLCSS}${P.theme.st=='fg'?FGIMG:''}${PCSS2}${m}</style></head><body class="tr-${P.tr||'fade'}${P.theme.st=='re'&&P.tr=='slide'?' corre':''}"><div class="hint">Gire o celular na horizontal para ver os slides maiores</div>${pgs}<div id="ui"><span id="wk"></span><span id="ct"></span><button onclick="fs()">⛶ Tela cheia</button></div><div id="bar" style="background:${P.theme.ac}"></div>${P.theme.st=='fg'?'<script>'+fgfire+';fgfire()<\/script>':''}${ini?'<script>window.__i='+ini+'<\/script>':''}<script>${NAV}<\/script></body></html>`}
function play(){$('pl').hidden=false;$('x').hidden=true;$('pf').onload=()=>{const w=$('pf').contentWindow;w.focus();w.addEventListener('keydown',e=>{if(e.key=='Escape')stop()});w.addEventListener('pointerdown',e=>{if(e.pointerType!='touch')return;$('x').hidden=false;clearTimeout(play.t);play.t=setTimeout(()=>$('x').hidden=true,2000)})};$('pf').srcdoc=exportHTML(sel);$('pl').requestFullscreen?.().catch(()=>{})}
function stop(){if($('pl').hidden)return;$('pl').hidden=true;$('pf').onload=null;$('pf').srcdoc='';if(document.fullscreenElement)document.exitFullscreen()}
addEventListener('keydown',e=>{if(e.key=='Escape')stop()});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement)stop()});
addEventListener('resize',()=>{if(!$('ed').hidden&&!editando())pvm()});
rec();fgfire();
