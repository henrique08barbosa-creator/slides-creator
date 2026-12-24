/* versículo do Chama: referência, traço e sombra acompanham o texto em qualquer tamanho */
const REFS=[['1a','Sem traço'],['1b','Retângulo'],['1c','Traço ao lado'],['2a','Sem traço, mais forte'],['2b','Retângulo, mais forte'],['2c','Traço, mais forte']];
const refDe=T=>REFS.some(x=>x[0]==T.rl)?T.rl:'1c';
function arrumaFg(raiz){const sl=raiz.querySelector('.sl'),fx=sl&&sl.querySelector('.fx');if(!fx)return;const z=sl.getBoundingClientRect().width/1920||1,R=fx.querySelector('.rf'),t=fx.querySelector('.vt'),F=fonteDe(t);
  if(R){const m=fx.dataset.r,cx=m[1]=='b',e=cx?Math.max(2.6,F.f*.06):0,S=R.style;let q=Math.min(F.f*.92,Math.max(F.f*.74,28)),G;R.dataset.b0=q;q*=lerZ(sl).ref||1;if(sl.matches('.s-au'))q=Math.min(q,120);S.padding=S.margin='0';
    // referência muito comprida diminui até caber
    for(;;){S.fontSize=q+'px';if(q<=16||R.offsetWidth<=fx.clientWidth-(cx?q*.7+2*e:0))break;q-=1}G=fonteDe(R);
    const pv=q*.25,h=G.cap+2*pv;S.lineHeight=2*(pv+G.cap)-G.A+G.D+'px';S.height=h+'px';S.borderWidth=e+'px';S.borderRadius=q*.24+'px';
    const X=fx.getBoundingClientRect().left,tinta=(L,o)=>{let a=1e9,b=-1e9;cxt.font=o.css;if('fontStretch'in cxt)cxt.fontStretch=o.st;const M={};for(const[c,r]of L){const u=M[c]??=cxt.measureText(c);a=Math.min(a,(r.left-X)/z-u.actualBoundingBoxLeft);b=Math.max(b,(r.right-X)/z-o.ls-u.width+u.actualBoundingBoxRight)}return[a,b]};
    let LR=letrasDe(R);if(cx&&LR.length){const[a,b]=tinta(LR,G),r=R.getBoundingClientRect(),l=(r.left-X)/z+e,d=(r.right-X)/z-e;S.padding=`0 ${Math.max(0,q*.32+b-d)}px 0 ${Math.max(0,q*.32-(a-l))}px`}
    // distância entre a base da referência (ou do retângulo) e o topo das maiúsculas do versículo
    const topo=(F.lh-F.A-F.D)/2+F.A-F.cap,g=F.f*(cx?.52:.62)*(sl.matches('.s-au')?1.45:1)*(+fx.dataset.g||1),D=+sl.dataset.d||0,g2=D?Math.max(F.f*.12,Math.min(g+D,Math.max(g,(sl.matches('.s-au')?770:860)-t.offsetHeight-h))):g;S.marginBottom=g2-topo-(cx?0:pv)+'px';
    const tr=fx.querySelectorAll('.tr');if(tr.length){LR=letrasDe(R);const LT=letrasDe(t);tr.forEach(x=>x.hidden=true);if(LR.length&&LT.length){const[a,b]=tinta(LR,G),[c,d]=tinta(LT,F),y=cxt.measureText('-'),al=sl.classList.contains('al-r')?'r':sl.classList.contains('al-c')?'c':'l';cxt.font=G.css;const y2=cxt.measureText('-'),w=Math.max(2,(y2.actualBoundingBoxAscent+y2.actualBoundingBoxDescent)*.68);
      const poe=(x,i,f)=>{if(f-i<40)return;x.hidden=false;x.style.cssText=`left:${i}px;width:${f-i}px;height:${w}px;top:${R.offsetTop+pv+G.cap/2-w/2}px;border-radius:${w*.3}px`};
      if(al!='r')poe(tr[0],b+q*.42,d);if(al!='l')poe(tr[1],c,a-q*.42)}}}
  if(!sl.matches('.s-fg'))return;
  // bloco no céu; os mais altos descem até ficar no meio do slide
  const h=fx.offsetHeight,c=462+68*Math.max(0,Math.min(1,(h-590)/290)),y=c-h/2,sb=sl.querySelector('.sb'),H=h*1.12+560;fx.style.top=y+'px';if(sb)sb.style.cssText=`left:365px;width:2040px;top:${c-34-H/2}px;height:${H}px`}
// título de uma linha só (Pôster e Suíço) diminui até caber na tela
function fitTitulo(raiz){const sl=raiz.querySelector('.sl'),z=sl?sl.getBoundingClientRect().width/1920||1:1;raiz.querySelectorAll('h1.g1,h1.sg,h1.sg2').forEach(h=>{const g=document.createRange();g.selectNodeContents(h);let f=parseFloat(getComputedStyle(h).fontSize);const lim=sl.getBoundingClientRect().left+1860*z;while(f>60&&g.getBoundingClientRect().right>lim){f-=4;h.style.fontSize=f+'px'}})}
// encaixa os textos do slide depois de montado ou editado
// abertura do Aurora: saudação ou título muito longos diminuem juntos até caber
function cabeAbertura(raiz){const sl=raiz.querySelector('.s-au.cover,.s-au.end'),b=sl?.querySelector('.bd');if(!b)return;const max=sl.querySelector('.gl')?680:900;const es=[...b.querySelectorAll('.ah,.tt,h2')];b.querySelectorAll('[style*=margin]').forEach(e=>e.style.marginTop='');es.forEach(e=>e._b??=corpo(e));let f=1;do{es.forEach(e=>e.style.fontSize=e.dataset.b0=e._b*f+'px');es.forEach(e=>e.dataset.b0=e._b*f);f-=.04}while(b.offsetHeight>max&&f>.3)}
function acerta(raiz){cabeAbertura(raiz);soltaLugar(raiz);tamanhos(raiz);estreita(raiz);fitTitulo(raiz);const v=raiz.querySelector('.vt');if(v)fit(v);limitaTamanhos(raiz);distancia(raiz);const sl=raiz.querySelector('.sl');if(sl&&v)centra(sl);posiciona(raiz);fitPlaca(raiz);if(raiz.querySelector('.plc')&&raiz.querySelector('.sl[data-m]')){posiciona(raiz);fitPlaca(raiz)}arrumaFg(raiz);if(raiz.querySelector('.fx')){soltaLugar(raiz);if(sl&&v)centra(sl);posiciona(raiz)}arrumaLogos(raiz)}
function caixaRef(){const a=refDe(P.theme);return`<h3>Referência</h3><div class="rl6">${REFS.map(([k,n])=>`<button class="r${k}${k==a?' on':''}" title="${n}" aria-label="${n}" aria-pressed="${k==a}" onclick="mudaRef('${k}')"><span><b>Jo 3:16</b><i></i></span><small>${n}</small></button>`).join('')}</div><p class="mu" style="font-size:13px;margin:8px 0">Vale para todos os versículos.</p>`}
function mudaRef(k){P.theme.rl=k;save();thumbs();pvm();props()}
// na placa o agradecimento ocupa duas tábuas; nos outros estilos é uma frase só
function fimPlaca(){const fg=P.theme.st=='fg';P.slides.forEach(s=>{if(s.t!='end')return;if(fg&&!s.sub&&/^Obrigado pela sua presença!?$/.test(s.main)){s.sub=s.main.slice(9);s.main='Obrigado'}else if(!fg&&s.main=='Obrigado'&&/^pela sua presença!?$/.test(s.sub)){s.main+=' '+s.sub;s.sub=''}})}
// projetos do Chama antigo passam para as cores novas
function chamaNovo(T){if(T.st!='fg')return;const velho=/^#(0A2A66|0A0A18|1A2C8C)$/i.test(T.bg);delete T.ft;if(velho){delete T.sh;Object.assign(T,PAL.fg)}}
