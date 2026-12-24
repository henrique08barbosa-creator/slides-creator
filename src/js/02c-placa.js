/* placa de madeira do Bem-vindos e do Obrigado (estilo Chama); alt = altura da tábua de baixo */
function placaSVG(alt){const TI='#21143d';let n=11;const r=()=>{const x=Math.sin(++n*127.1+311.7)*43758.5453;return x-Math.floor(x)},f=v=>Math.round(v*10)/10,J=a=>(r()-.5)*2*a;
const tr=(d,w=2.4,o=1,c=TI)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const D=p=>'M'+p.map(a=>f(a[0])+' '+f(a[1])).join('L')+'Z',pl=(p,c,w=4)=>`<path d="${D(p)}" fill="${c}"${w?` stroke="${TI}" stroke-width="${w}" stroke-linejoin="round"`:''}/>`;
const clip=(p,x)=>{const i='q'+(++n);return`<clipPath id="${i}"><path d="${D(p)}"/></clipPath><g clip-path="url(#${i})">${x}</g>`};
const X0=915,X1=1825,TB=[[382,64],[451,214],[670,alt]];
const borda=(x0,x1,y,h)=>{const a=[],b=[];for(let x=x0;x<x1-30;x+=65){a.push([x+J(8),y+J(1.8)]);b.unshift([x+J(8),y+h+J(1.8)])}a[0][0]=x0+J(3);b.at(-1)[0]=x0+J(3);const e=[];for(const t of[.22,.4,.62,.8])e.push([x1+J(5),y+h*t]);const l=e.map(p=>[x0+J(4),p[1]]).reverse();return[...a,[x1,y+2],...e,[x1+J(3),y+h-2],...b,...l]};
const tabua=(x0,x1,y,h,C)=>{const p=borda(x0,x1,y,h),nos=h>90?[]:[[x1-190,y+h*.5]];let g='',g2='';
 // veios longos que desviam dos nós
 for(let yy=y+7;yy<y+h-4;yy+=6.5+r()*4){let d='',pen=0;for(let x=x0;x<=x1;x+=14){let q=yy+Math.sin(x*.006+yy*.05)*2.4;for(const[nx,ny]of nos){const dx=(x-nx)/46,dy=q-ny,k=Math.exp(-dx*dx);q+=(dy>=0?1:-1)*k*13*Math.exp(-Math.abs(dy)/22)}const on=Math.sin(x*.0137+yy*1.7)+Math.sin(x*.031+yy*.9)>-.15;if(on){d+=(pen?'L':'M')+f(x)+' '+f(q);pen=1}else pen=0}(r()<.35?g2+=d:g+=d)}
 let s=pl(p,C.m)+clip(p,tr(g,1.5,.42)+tr(g2,2.4,.5));let e='';for(const[nx,ny]of nos)e+=`<ellipse cx="${f(nx)}" cy="${f(ny)}" rx="13" ry="7" fill="${C.e}" stroke="${TI}" stroke-width="2.2"/>`+tr(`M${f(nx-6)} ${f(ny)}q6 -4 12 0`,1.6,.8);
 // luz do fogo na aresta de cima e à esquerda; sombra em hachura embaixo e à direita
 let l=tr(p.slice(0,15).map((a,i)=>(i?'L':'M')+f(a[0]+5)+' '+f(a[1]+5)).join(''),3.4,.9,C.l),h1='',h2='';for(let x=x0+8;x<x1;x+=6.4)h1+=`M${f(x)} ${f(y+h)}l${f(5+r()*4)} ${f(-7-r()*11)}`;for(let k=0;k<h/4.6;k++)h2+=`M${x1+4} ${f(y+k*4.6)}l${f(-16-r()*44)} ${f(9+r()*14)}`;
 let c='';for(let k=0;k<3;k++){const yy=y+h*(.2+r()*.6);c+=`M${x0-4} ${f(yy)}l${f(22+r()*30)} ${f(J(4))}`;const y2=y+h*(.2+r()*.6);c+=`M${x1+4} ${f(y2)}l${f(-22-r()*26)} ${f(J(4))}`}
 return s+clip(p,e+l+tr(h1,1.8,.6)+tr(h2,1.8,.6)+tr(c,3,.9))+`<path d="${D(p)}" fill="none" stroke="${TI}" stroke-width="4.4" stroke-linejoin="round"/>`};
const paraf=(x,y)=>`<circle cx="${x+2}" cy="${y+3}" r="9" fill="${TI}" opacity=".45"/><circle cx="${x}" cy="${y}" r="8.5" fill="#d9a79a" stroke="${TI}" stroke-width="3"/>`+tr(`M${x-4} ${y+2.5}l8 -5`,2.6)+tr(`M${x-4.5} ${y-3}a6 6 0 0 1 4 -2.6`,1.8,1,'#fff1de');
const poste=(x,y0,y1,C,w=58)=>{const a=[[x-w/2-15,y0+9],[x-w/2,y0+4],[x-w/2,y1],[x-w/2-15,y1-5]],p=[[x-w/2,y0+4],[x+w/2,y0],[x+w/2,y1],[x-w/2,y1]];let v='',h='';for(let k=0;k<20;k++){const xx=x-w/2+6+r()*(w-12),b=y0+16+r()*(y1-y0-90);v+=`M${f(xx)} ${f(b)}q${f(J(3))} 26 ${f(J(2))} ${f(34+r()*60)}`}for(let y=y0+6;y<y1;y+=5.6)h+=`M${x+w/2} ${f(y)}l${f(-10-r()*15)} ${f(8+r()*8)}`;return pl(a,C.q,3.6)+pl(p,C.p,4)+clip(p,tr(v,1.7,.42)+tr(h,1.8,.6)+tr(`M${x-w/2+5} ${y0+8}V${y1}`,3,.8,C.pl))};
const capim=(x,y,w)=>{let d='';for(let i=0;i<w/4.4;i++){const a=x-w/2+i*4.4+J(3),u=Math.abs(a-x)/(w/2),h=(12+r()*r()*50)*(1.15-u*.6),k=J(15),z=1.9+r()*1.6;d+=`M${f(a-z)} ${f(y+8+J(3))}Q${f(a-z+k*.2)} ${f(y-h*.5)} ${f(a+k)} ${f(y-h)}Q${f(a+z+k*.35)} ${f(y-h*.4)} ${f(a+z)} ${y+8}Z`}return`<path d="${d}" fill="${TI}"/>`};
const COR={mel:{m:'#c98a62',e:'#8a4f43',l:'#f4c795',p:'#9a5a4c',pl:'#d08a66',q:'#e0875a',f:'#f09a5e'}};
const placa=C=>{n=11;let s='';for(const x of[1010,1730])s+=`<path d="M${x-40} 938q120 -16 190 6q-90 18 -190 -6Z" fill="${TI}" opacity=".38"/>`+poste(x,330,934,C);
 // sombra da placa nos postes e espessura à esquerda, acesa pelo fogo
 for(const x of[1010,1730]){let d='';for(let k=0;k<13;k++)d+=`M${x-29} ${f(672+alt+k*4.4)}l58 ${f(-3+J(3))}`;s+=tr(d,2,.7)}
 TB.forEach(([y,h],i)=>{const o=[0,7,-4][i];s+=pl([[X0+o-20,y+9],[X0+o+3,y+2],[X0+o+3,y+h-1],[X0+o-20,y+h-7]],C.f,3.8)+tr([.3,.55,.78].map(t=>`M${X0+o-16} ${f(y+6+h*t)}l12 -3`).join(''),1.8,.6)+tabua(X0+o,X1+[0,-8,4][i],y,h,C)});
 // só na tábua de cima: na de baixo o texto cortava o parafuso ao meio
 for(const x of[1010,1730])s+=paraf(x,TB[0][0]+32);
 return s+capim(1002,934,150)+capim(1730,934,140)};
return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080">${placa(COR.mel)}</svg>`}
function placaCSS(){const u=a=>`url("data:image/svg+xml,${encodeURIComponent(placaSVG(a)).replace(/'/g,'%27')}")`;return`.s-fg .plc{background-image:${u(96)}}.s-fg .plc.alta{background-image:${u(156)}}`}
const naPlaca=(a,b)=>`<div class="plc"><div class="tb1">${a}</div><div class="tb2">${b}</div></div>`;
const cxt=document.createElement('canvas').getContext('2d');
const fonteDe=el=>{const c=getComputedStyle(el),f=parseFloat(c.fontSize);cxt.font=`${c.fontWeight} ${f}px ${c.fontFamily}`;if('fontStretch'in cxt)cxt.fontStretch=parseFloat(c.fontStretch)<90?'semi-condensed':'normal';const H=cxt.measureText('H');return{f,ls:parseFloat(c.letterSpacing)||0,lh:parseFloat(c.lineHeight)||f*1.2,A:H.fontBoundingBoxAscent,D:H.fontBoundingBoxDescent,cap:H.actualBoundingBoxAscent,css:cxt.font,st:cxt.fontStretch}};
// cada letra visível com a posição que ela tem no texto
function letrasDe(el){const w=document.createTreeWalker(el,4),g=document.createRange(),o=[];let n;while(n=w.nextNode())for(let i=0;i<n.length;i++){if(!n.data[i].trim())continue;g.setStart(n,i);g.setEnd(n,i+1);const r=g.getBoundingClientRect();if(r.width)o.push([n.data[i],r])}return o}
// linhas do texto: [letras com os espaços, esquerda, direita, meio da altura]. Do navegador só vem onde cada linha começa e termina
function linhasDe(el){const w=document.createTreeWalker(el,4),g=document.createRange(),o=[];let n,l,esp=false;while(n=w.nextNode())for(let i=0;i<n.length;i++){const c=n.data[i];if(!c.trim()){esp=true;continue}g.setStart(n,i);g.setEnd(n,i+1);const r=g.getBoundingClientRect();if(!r.width){if(l&&/\p{M}/u.test(c))l[0]+=c;continue}const y=(r.top+r.bottom)/2;if(!l||Math.abs(y-l[3])>r.height*.4)o.push(l=['',r.left,r.right,y]);else if(esp)l[0]+=' ';esp=false;l[0]+=c;l[1]=Math.min(l[1],r.left);l[2]=Math.max(l[2],r.right)}return o}
// distância de cada letra ao começo da linha, medida pelo próprio aplicativo numa letra 10 vezes maior: assim o espaçamento é igual em todo navegador
function passos(txt,F,ws){cxt.font=F.css.replace(/[\d.]+px/,F.f*10+'px');if('fontStretch'in cxt)cxt.fontStretch=F.st;const s=[...txt.normalize('NFC').toUpperCase()],m=x=>cxt.measureText(x).width/10;let e=0;const o=s.map((c,i)=>{const a=m(s.slice(0,i+1).join(''))-m(c)+i*F.ls+e*ws;if(c==' ')e++;return[c,a]});return[o,m(s.join(''))+(s.length-1)*F.ls+e*ws]}
/* letra entalhada na madeira: desenhada como imagem a partir do texto editável, sem filtro SVG (que manchava em alguns computadores) */
const ENT=new Map();
function entalha(tb,el,k,sy){let im=tb.querySelector('.en');if(!im){im=new Image;im.className='en';im.alt='';tb.append(im)}
  const B=tb.getBoundingClientRect(),z=B.width/905||1,E=el.getBoundingClientRect(),F=fonteDe(el),W=905,H=Math.round(B.height/z),cy=(E.top+E.height/2-B.top)/z,q=n=>Math.round(n*4)/4,ws=parseFloat(getComputedStyle(el).wordSpacing)||0,G=[],L=linhasDe(el).flatMap(([t,a,b,y])=>{const[o,w]=passos(t,F,ws),d=(b-a)/z-F.ls,sx=Math.abs(d/w-1)>.03&&d/w>.75&&d/w<1.3?d/w:1,x0=((a+b)/2-B.left)/z-F.ls/2-w*sx/2,Y=q((y-B.top)/z-(F.A+F.D)/2+F.A);G.push([q(x0),Y,q(w*sx)]);return o.filter(p=>p[0]!=' ').map(([c,p])=>[c,q(x0+p*sx),Y,+sx.toFixed(3)])});
  if(!L.length){im.hidden=true;return}im.hidden=false;const id=JSON.stringify([F.css,F.st,H,Math.round(cy),L]);
  if(!ENT.has(id)){const Q=2,cv=()=>{const c=document.createElement('canvas');c.width=W*Q;c.height=H*Q;const x=c.getContext('2d');x.scale(Q,Q);x.font=F.css;if('fontStretch'in x)x.fontStretch=F.st;x.lineJoin='round';return x};
    const poe=(x,dx,dy,modo,cor,lw)=>{x.save();x.globalCompositeOperation=modo;x.fillStyle=x.strokeStyle=cor;x.translate(dx,cy+dy);x.scale(1,sy);x.translate(0,-cy);for(const[c,a,b,e]of L){x.save();x.translate(a,b);x.scale(e,1);if(lw){x.lineWidth=lw;x.strokeText(c,0,0)}else x.fillText(c,0,0);x.restore()}x.restore()};
    const aresta=(dx,dy,cor)=>{const x=cv();poe(x,0,0,'source-over',cor);poe(x,dx,dy,'destination-out','#000');return x.canvas};
    const x=cv(),R=k==1?25:11;x.save();x.beginPath();x.rect(0,15,W,H-32);x.clip();for(let i=0;i<5;i++){x.globalAlpha=[.3,.45,.7,1,1][i];const e=R-i*R/9;poe(x,0,0,'source-over','#c98a62',2*e);
      // limpa também os vãos entre as palavras, para não sobrar risco da madeira no meio do texto
      x.save();x.translate(0,cy);x.scale(1,sy);x.translate(0,-cy);x.fillStyle='#c98a62';for(const[a,b,w]of G)x.fillRect(a-e/2,b-F.cap-e/2,w+e,F.cap+e);x.restore()}x.globalAlpha=1;x.restore();
    poe(x,.4*k,2.2*k,'source-over','#f3c391');poe(x,0,0,'source-over','#21143d',2.6*k);poe(x,0,0,'source-over','#4a2234');for(const c of[aresta(-.5*k,-1.3*k,'#a4523f'),aresta(1.6*k,5*k,'#160a20')])x.drawImage(c,0,0,W,H);
    if(ENT.size>40)ENT.clear();ENT.set(id,x.canvas.toDataURL())}
  if(im.src!=ENT.get(id))im.src=ENT.get(id)}
// a maior letra que cabe na tábua; se o texto de baixo for comprido, a tábua cresce
function fitPlaca(r){const p=r.querySelector('.plc');if(!p)return;const k=parseFloat(getComputedStyle(p).getPropertyValue('--k'))||1,cabe=(el,max,L,H,min)=>{let z=max*k;const c=()=>{el.style.fontSize=z+'px'};el.style.maxWidth=L+'px';c();while((el.offsetHeight>H||el.scrollWidth>L+1)&&z>min){z-=1;c()}return z};
  const[a,b]=[p.querySelector('.fh'),p.querySelector('.ft2')];const Z=lerZ(r.querySelector('.sl')),fim=r.querySelector('.end'),fa=(fim?Z.main:Z.sub)||1,fb=(fim?Z.sub:Z.title)||1,za=a.dataset.b0=cabe(a,130,Math.min(850,745*k),Math.min(152,144*k),30);if(fa<1)a.style.fontSize=za*fa+'px';else if(fa>1)cabe(a,za*fa/k,Math.min(850,745*k*fa),Math.min(152,144*k*fa),30);p.classList.remove('alta');const ideal=Math.min(54,40*Math.max(1,k));let zb=cabe(b,54,Math.min(810,Math.max(600*k,b.textContent.length>21?790:0)),66*Math.min(1,k),16);if(zb<ideal*.8*Math.min(1,k)){p.classList.add('alta');zb=cabe(b,48,800,116*Math.min(1,k),16)}
  // tamanho escolhido pela pessoa; a tábua de baixo cresce se precisar
  b.dataset.b0=zb;if(fb<1)b.style.fontSize=zb*fb+'px';else if(fb>1&&cabe(b,zb*fb/k,800,p.matches('.alta')?116:66,16)<zb*fb-1.5&&!p.matches('.alta')){p.classList.add('alta');cabe(b,zb*fb/k,800,116,16)}
  // mede sem a perspectiva
  p.style.transform=a.style.transform=b.style.transform='none';entalha(a.parentNode,a,1,1.36);entalha(b.parentNode,b,.5,1.12);p.style.transform=a.style.transform=b.style.transform=''}
