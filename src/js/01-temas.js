const $=id=>document.getElementById(id);
const SLCSS=`@@include(css/slides.css)@@
`;
const FGIMG=chamaCSS()+placaCSS()+`@@include(css/fontes-chama.css)@@`;
const FONTCSS=`@@include(css/fontes.css)@@`;
const FONTX={cz:`@@include(css/fontes-cz.css)@@`,mc:`@@include(css/fontes-mc.css)@@`,ge:`@@include(css/fontes-ge.css)@@`,mo:`@@include(css/fontes-mo.css)@@`,ou:`@@include(css/fontes-ou.css)@@`,so:`@@include(css/fontes-so.css)@@`,nu:`@@include(css/fontes-nu.css)@@`,sg:`@@include(css/fontes-sg.css)@@`,os:`@@include(css/fontes-os.css)@@`,pf:`@@include(css/fontes-pf.css)@@`,lo:`@@include(css/fontes-lo.css)@@`,bi:`@@include(css/fontes-chama.css)@@`};
document.head.insertAdjacentHTML('beforeend','<style>'+FONTCSS+Object.values(FONTX).slice(0,-1).join('')+SLCSS+FGIMG+'</style>');
// fontes prontas antes de medir texto: sem isso o ajuste automático erra e corta versículos longos
if(document.fonts){document.fonts.forEach(f=>f.load().catch(()=>{}));document.fonts.ready.then(()=>{if(!P)return;if(!editando())R();else{acerta($('pvw').querySelector('.in'));thumbs()}})}
const STY=[['pp','Papel'],['fg','Chama'],['ct','Degradê'],['su','Suíço'],['au','Aurora'],['po','Pôster'],['cc','Preto e Coral'],['ci','Cinema'],['bc','Blocos'],['ed','Clássico'],['se','Revista'],['glow','Moderno'],['mt','Montanha'],['jo','Jornal'],['fo','Formas'],['re','Retrô'],['rv','Relevo']];
const PAL={glow:{bg:'#050505',fg:'#FFFFFF',ac:'#F0502F'},ed:{bg:'#101114',fg:'#F4F2EC',ac:'#E3A93B'},po:{bg:'#0B0B0B',fg:'#F4F1E8',ac:'#D9FF3F'},se:{bg:'#14110F',fg:'#F3EBDD',ac:'#C9A36B'},bc:{bg:'#0D0D10',fg:'#FFFFFF',ac:'#FF5B2E'},ci:{bg:'#0A0B0E',fg:'#EDEDED',ac:'#8FB8FF'},au:{bg:'#0B0A1F',fg:'#FFFFFF',ac:'#7B61FF'},su:{bg:'#F2F0EA',fg:'#111111',ac:'#FF4A1C'},pp:{bg:'#F3ECDF',fg:'#1E2B26',ac:'#C8553D'},ct:{bg:'#34104A',fg:'#FFFFFF',ac:'#FF5C7A'},fg:{bg:'#38329A',fg:'#FFF3D6',ac:'#FFC766'},cc:{bg:'#000000',fg:'#FFFFFF',ac:'#E63946'},mt:{bg:'#8FC6DA',fg:'#1B2552',ac:'#A8405F',x2:'#FBDDBB',x3:'#141D45'},jo:{bg:'#ECEBE6',fg:'#151515',ac:'#B5121B'},fo:{bg:'#FAFAF7',fg:'#14161F',ac:'#F2452E'},re:{bg:'#0F4A4A',fg:'#FFF1D6',ac:'#FFBE3D',a2:'#F58A2C',a3:'#E2532B',x2:'#A8323A'},rv:{bg:'#0B2A21',fg:'#F1FFF7',ac:'#FFB84D',ln:'#5FC79A'}};
const rnd=c=>{const k=STY.map(x=>x[0]).filter(x=>x!=c);return k[Math.floor(Math.random()*k.length)]};
function vars(t){const L=c=>{const n=parseInt(c.slice(1),16),f=x=>{x/=255;return x<=.03928?x/12.92:Math.pow((x+.055)/1.055,2.4)};return .2126*f(n>>16&255)+.7152*f(n>>8&255)+.0722*f(n&255)};
const X={a2:'--a2',a3:'--a3',gl:'--gl',mu:'--mu',on:'--on',ln:'--ln',sh:'--sh',lb:'--lb',x2:'--x2',x3:'--x3',gc:'--gc',gb:'--gb',dt:'--dt',ft:'--ft',r1:'--r1',r2:'--r2',wl:'--wl',rf:'--rf',hl:'--hl'};let o='';for(const k in X)if(t[k])o+=`;${X[k]}:${t[k]}`;if(t.vs)o+=';--vs:'+t.vs+'px';
return`--bg:${t.bg};--fg:${t.fg};--ac:${t.ac};--on:${L(t.ac)>.22?'#0B0B0D':'#FFFFFF'};--k:${t.k};--m:${t.mg}px${o}`}
