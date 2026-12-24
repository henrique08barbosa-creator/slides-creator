/* ---- Montanha, Jornal, Formas, Retrô e Relevo ----
   O desenho é um svg atrás do texto. O bloco do texto guarda em data-rg a área livre do slide, usada para mover e aumentar. */
const sorte=s=>()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const guardado={},umaVez=(k,f)=>guardado[k]??=f();let idArte=0;
const arte=x=>`<svg class="art" viewBox="0 0 1920 1080" aria-hidden="true">${x}</svg>`;
// nome da palavra e contador, alinhados com a área do texto
const topoN=(s,c,st,a,b,y)=>{const e=(k,x,q)=>temEl(s,c.th,k)?`<div class="${k=='no'?'tl':'cn'}" style="top:${y}px;${q}">${x}</div>`:'';return e('no',c.e(c.t),`left:calc(${a}px + var(--m));max-width:${Math.min(1100,(b-a)-420)}px`)+e('ct',`${c.num} / ${c.tot}`,`right:calc(${1920-b}px + var(--m))`)};
// área livre: x de a até b, y de y0 até y1
const blocoN=(a,b,y0,y1,x)=>`<div class="bd" data-rg="${a+40},${y0},${b-40},${y1}" style="left:calc(${a}px + var(--m));right:calc(${1920-b}px + var(--m));top:${(y0+y1)/2}px">${x}</div>`;
const textoN=(s,c,meio='')=>s.t=='cover'?`<h1>${c.e(s.sub)}</h1>${meio}<div class="tt">${c.e(s.title)}</div>`:s.t=='verse'?`<div class="rf">${c.e(s.ref)}</div><div class="vt">${c.vtx}</div>`:s.t=='phrase'?`<div class="vt ph">${c.hi(s.text)}</div>`:`<h2>${c.e(s.main)}</h2>${meio}${s.sub?`<div class="tt">${c.e(s.sub)}</div>`:''}`;
const temTopo=(s,c)=>temEl(s,c.th,'no')||temEl(s,c.th,'ct');
// zona em que o logo muda de cor ou que ele deve evitar
const zona=(x,y,w,h,cor,evita)=>`<i class="ob${evita?' ev':''}"${cor?` data-c="${cor}"`:''} style="left:${x}px;top:${y}px;width:${w}px;height:${h}px"></i>`;

function st_mt(s,c){const k=letraDe(s),b=k=='c'?0:k=='v'?230:10,mo=temEl(s,c.th,'mo'),so=temEl(s,c.th,'so'),sx=k=='e'?960:1420,sy=k=='v'?790:k=='e'?690:470,id='mt'+ ++idArte;
const D=umaVez('mt'+k,()=>{const L=[[640,120,3,1],[710,130,8,1.2],[790,130,15,1.1],[870,110,21,1.4],[950,95,34,1.2],[1030,70,41,1.6]],cr=([y,a,s0,p])=>{const r=sorte(s0),h=[0,0,0,0,0].map(()=>r()*6.28),o=[];for(let x=-20;x<=1940;x+=20){const t=x/1920*6.283*p,v=Math.sin(t*.9+h[0])*.5+Math.sin(t*2.1+h[1])*.28+Math.abs(Math.sin(t*3.3+h[2]))*.32+Math.sin(t*9+h[3])*.05+(r()-.5)*.05;o.push([x,+(y+b-v*a).toFixed(1)])}return o},P=L.map(cr);
  const r=sorte(5),r2=sorte(9);let pi='';for(let i=0;i<34;i++){const x=i<17?r()*520:1380+r()*540,y=1050+b*.5+r()*50,h=90+r()*110,n=q=>(h*q).toFixed(1);pi+=`<path style="--d:${(7-x/1920*3.2+r2()*1.1).toFixed(2)}s" d="M${x.toFixed(1)} ${(y-h).toFixed(1)}l${n(.2)} ${n(.36)}h${n(-.08)}l${n(.16)} ${n(.3)}h${n(-.1)}l${n(.17)} ${n(.36)}h${n(-.7)}l${n(.17)} ${n(-.36)}h${n(-.1)}l${n(.16)} ${n(-.3)}h${n(-.08)}z"/>`}
  // cruz pequena no pico da terceira montanha, da mesma cor dela
  const pico=P[2].filter(q=>q[0]>540&&q[0]<1240).sort((a,b)=>a[1]-b[1])[0];
  return{P:P.map(p=>'M-20 1100'+p.map(q=>'L'+q.join(' ')).join('')+'L1940 1100Z'),pi,x:pico[0],y:pico[1]}});
const y1=!mo?1036:k=='c'?640:k=='v'?870:610,y0=temTopo(s,c)?122:44;
return`<i class="ceu"></i>`+arte(`<defs>${[1,2,3,4,5,6].map(i=>`<linearGradient id="${id}${i}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--m${i})"/><stop offset="1" style="stop-color:color-mix(in srgb,var(--m${i}) 72%,var(--m${Math.max(1,i-1)}))"/></linearGradient>`).join('')}<radialGradient id="${id}s"><stop offset="0" stop-color="#FFF6D8"/><stop offset=".3" stop-color="#FFF0C4" stop-opacity=".7"/><stop offset="1" stop-color="#FFE3A8" stop-opacity="0"/></radialGradient></defs>${so?`<circle cx="${sx}" cy="${sy}" r="420" fill="url(#${id}s)"/><circle cx="${sx}" cy="${sy}" r="112" fill="#FFFBEA"/>`:''}${mo?D.P.map((d,i)=>(i==2&&temEl(s,c.th,'cr')?`<path d="M${D.x-4} ${D.y+16}v-86h8v86zM${D.x-21} ${D.y-50}h42v8h-42z" style="fill:var(--m3)"/>`:'')+`<path d="${d}" fill="url(#${id}${i+1})"/>`).join(''):''}`)+(mo&&temEl(s,c.th,'ar')?arte(D.pi).replace('"art"','"art pin"'):'')
+(mo?zona(0,k=='c'?760:k=='v'?930:800,1920,400,'#fff'):'')+topoN(s,c,'mt',0,1920,56)+blocoN(0,1920,y0,y1,textoN(s,c))}

// gravura do jornal: sol nascendo atrás dos montes, com a igreja no alto
const gravura=()=>umaVez('jo',()=>{const X0=100,X1=1820,B=985,cx=960,cy=880,r=sorte(4);let o='';
  for(let i=0;i<61;i++){// os raios da direção da cruz terminam antes da igreja, para ela ficar sobre o céu limpo
  const a=Math.PI*(1+(i+.5)/61),z=i>52&&i<56,g=i%2||z,r1=g?172:152,r0=r()*160,r2=z?[430,500,455][i-53]:g?620+r0:1050,w=g?.0075:.0125,p=(R,q)=>`${(cx+Math.cos(a+q)*R).toFixed(1)} ${(cy+Math.sin(a+q)*R).toFixed(1)}`;o+=`<path d="M${p(r1,0)}L${p(r1+90,w)}L${p(r2,w*1.05)}L${p(r2+30,0)}L${p(r2,-w*1.05)}L${p(r1+90,-w)}Z"/>`}
  o+=`<circle cx="${cx}" cy="${cy}" r="132" class="pa"/><circle cx="${cx}" cy="${cy}" r="132" fill="none" stroke-width="6" class="li"/>`;
  const monte=(c,h,w,b,n,lado)=>{const f=x=>b-h*Math.exp(-(((x-c)/w)**2)),L=(d,q)=>{let s='';for(let x=X0;x<=X1;x+=20)s+=(s?'L':'M')+x+' '+(f(x)+d+q*Math.sin(x/57+d)).toFixed(1);return s};let s=`<path d="${L(0,0)}V${B}H${X0}Z" class="pa"/><path d="${L(0,0)}" fill="none" class="li" stroke-width="6"/>`;
    // sombra em traços, mais grossos no lado longe do sol
    for(let i=1;i<=n;i++)for(let x=X0;x<X1;x+=20){const y=f(x)+i*15,q=lado*(x-c)/w,t=Math.max(0,Math.min(1,.42+q*.55-i*.018+.1*Math.sin(x/31+i)));if(y>B||t<.06)continue;s+=`<path d="M${x} ${y.toFixed(1)}L${x+20.5} ${(f(x+20)+i*15).toFixed(1)}" class="li" stroke-width="${(t*9.5).toFixed(1)}"/>`}return s};
  const mE=monte(330,190,330,965,16,-1),yI=965-150;
  const ig=`<g transform="translate(1500 ${yI+4}) scale(.82)"><path d="M-95 60V-30L-30 -82 36 -30V60Z" class="pa li" stroke-width="5"/><path d="M36 60V-60L70 -150 104 -60V60Z" class="pa li" stroke-width="5"/><path d="M70 -148v-62M50 -188h40" class="li" stroke-width="8"/><path d="M36 -60h68M-95 -30h131" class="li" stroke-width="5"/><path d="M58 60V18a12 12 0 0 1 24 0V60ZM60 -18a10 10 0 0 1 20 0v24h-20ZM-74 -7V-13a8 8 0 0 1 16 0V-7ZM-39 -7V-13a8 8 0 0 1 16 0V-7ZM-4 -7V-13a8 8 0 0 1 16 0V-7Z"/></g>`;
  let ca=`<path d="M${X0} 938Q960 900 ${X1} 938V${B}H${X0}Z" class="pa"/><path d="M${X0} 938Q960 900 ${X1} 938" fill="none" class="li" stroke-width="5"/>`;for(let i=-26;i<=26;i++){const a=960+i*21,b=960+i*74;ca+=`<path d="M${a} ${(919+Math.abs(i)*.35).toFixed(1)}L${b-7} ${B}H${b+9}Z"/>`}
  return`<g clip-path="inset(0)">${o}${mE}${ig}${monte(1500,150,300,965,14,1)}${ca}</g>`});
function st_jo(s,c){const k=letraDe(s),im=s.t=='cover'&&temEl(s,c.th,'im');
return`<i class="gn"></i><div class="lh a"></div><div class="lh b"></div><div class="tl">${c.e(c.t)}</div><div class="cn">Página ${c.u+1}</div>`+(im?`<svg class="art gv" viewBox="100 640 1720 345" aria-hidden="true">${gravura()}</svg>`+zona(100,650,1720,335,'',1):'')+blocoN(0,1920,k=='v'?170:160,im?622:984,textoN(s,c,s.t=='end'?'<i class="ru"></i>':''))}

function st_fo(s,c){const k=letraDe(s),fo=temEl(s,c.th,'fo'),cr=temEl(s,c.th,'cr'),D=umaVez('fo'+k,()=>{const r=sorte(k=='c'?14:k=='v'?22:33),C=['--x2','--x3','--ac','--a2','--a3','--fg'],pk=x=>{let c;do c=C[Math.floor(r()*6)];while(x&&x.includes(c));return c},F=c=>`style="fill:var(${c})"`;
  const pe=(x,y,z,cruz)=>{const a=pk(),b=pk([a]),q=pk([a,b]),t=Math.floor(r()*7),g=Math.floor(r()*4)*90,h=z/2,o=()=>[`<path d="M0 0H${z}A${z} ${z} 0 0 1 0 ${z}Z" ${F(b)}/>`,`<circle cx="${h}" cy="${h}" r="${h*.82}" ${F(b)}/><circle cx="${h}" cy="${h}" r="${h*.38}" ${F(q)}/>`,`<path d="M0 ${h}A${h} ${h} 0 0 1 ${z} ${h}Z" ${F(b)}/><path d="M0 ${z}A${h} ${h} 0 0 1 ${z} ${z}Z" ${F(q)}/>`,`<path d="M0 0L${z} ${z}H0Z" ${F(b)}/>`,[0,2,4].map(i=>`<rect y="${i*z/5}" width="${z}" height="${z/5}" ${F(b)}/>`).join(''),`<path d="M0 0A${h} ${h} 0 0 0 ${h} ${h}A${h} ${h} 0 0 0 0 ${z}Z M${z} 0A${h} ${h} 0 0 1 ${h} ${h}A${h} ${h} 0 0 1 ${z} ${z}Z" ${F(b)}/>`,`<path d="M0 0H${h}A${h} ${h} 0 0 1 ${h} ${z}H0Z" ${F(b)}/><circle cx="${h}" cy="${h}" r="${h*.3}" ${F(q)}/>`][t],
    X=(u,v)=>`<g transform="translate(${x} ${y})"><rect width="${z+.7}" height="${z+.7}" ${F(u)}/>${v}</g>`,n=X(a,`<g transform="rotate(${g} ${h} ${h})">${o()}</g>`);
    // a cruz ocupa um quadrado, feita das mesmas formas e cores
    return cruz?[n,X(cruz[0],`<path d="M0 ${z}V${h}A${h} ${h} 0 0 1 ${z} ${h}V${z}Z" ${F(cruz[1])}/><path d="M${z*.405} ${z*.1}h${z*.19}v${z*.2}h${z*.2}v${z*.18}h${-z*.2}v${z*.42}h${-z*.19}v${-z*.42}h${-z*.2}v${-z*.18}h${z*.2}z" ${F(cruz[2])}/>`)]:[n,n]};
  const o=[];if(k=='c')for(let i=0;i<3;i++)for(let j=0;j<4;j++)o.push(pe(1110+i*270,j*270,270,i==2&&j==2&&['--a2','--a3','--a2']));if(k=='v')for(let j=0;j<6;j++)for(let i=0;i<2;i++)o.push(pe(i*180,j*180,180,i==1&&j==3&&['--x3','--ac','--x3']));if(k=='e')for(let i=0;i<8;i++)for(let j=0;j<2;j++)o.push(pe(i*240,600+j*240,240,i==5&&j==0&&['--x2','--a3','--x2']));return[0,1].map(n=>o.map(x=>x[n]).join(''))});
const a=fo&&k=='v'?360:0,b=fo&&k=='c'?1110:1920;
return(fo?arte(D[+cr])+zona(...(k=='c'?[1110,0,810,1080]:k=='v'?[0,0,360,1080]:[0,600,1920,480]),'',1):'')+topoN(s,c,'fo',a,b,56)+blocoN(a,b,temTopo(s,c)?122:44,fo&&k=='e'?584:1036,lum(c.th.bg)<.2?textoN(s,c).replace('class="tt"','class="tt" style="color:var(--x3)"'):textoN(s,c))}

// a faixa entra num slide na altura em que saiu do anterior: um sobe, o outro desce
function st_re(s,c){const k=letraDe(s),fa=temEl(s,c.th,'fa'),sobe=c.u%2==0,A=930,H=150,w=48,g=k=='c',R=g?300:170,x1=g?1060:1570,C=['--x2','--a3','--a2','--ac','--cr'],[p,q]=sobe?[A,H]:[H,A],v=sobe?-1:1;
const f=C.map((cor,i)=>{const d=(i-2)*w,r1=R-v*d,r2=R+v*d,X=x1+R-v*d;return`<path d="M-60 ${p+d}H${x1}A${r1} ${r1} 0 0 ${sobe?0:1} ${X} ${p+v*R}V${q-v*R}A${r2} ${r2} 0 0 ${sobe?1:0} ${x1+2*R} ${q+d}H1980" fill="none" stroke-width="${w+1}" style="stroke:var(${cor})"/>`}).join('');
const b=fa?g?1240:1640:1920,tp=temTopo(s,c),y0=fa&&!sobe?296:tp?122:44,y1=fa&&sobe?786:fa&&tp?962:1036;
return(fa?arte(f)+zona(0,p-120,x1+R,240,'',1)+zona(x1+R-120,30,240,1020,'',1)+zona(x1+R,q-120,1920-x1-R,240,'',1):'')+topoN(s,c,'re',0,b,fa&&!sobe?1000:56)+blocoN(0,b,y0,y1,textoN(s,c))}

function st_rv(s,c){const k=letraDe(s),ca=k=='c'&&temEl(s,c.th,'ca'),PK={c:[[1450,430,330,1],[1130,860,260,.62],[1840,900,300,.7],[640,60,300,.45]],v:[[1880,120,330,1],[1780,980,280,.8],[120,1080,300,.6]],e:[[260,900,330,1],[1720,200,330,.95],[980,1130,330,.5],[700,-40,240,.5]]}[k];
const L=umaVez('rv'+k,()=>{const F=(x,y)=>PK.reduce((a,[px,py,s,h])=>a+h*Math.exp(-((x-px)**2*.8+(y-py)**2*1.25)/(2*s*s)),0)+.05*Math.sin(x/170+y/230)+.035*Math.sin(x/83-y/110),G=24,nx=80,ny=45,v=[],o=['',''];for(let j=0;j<=ny;j++)v.push(Array.from({length:nx+1},(_,i)=>F(i*G,j*G)));
  for(let n=1;n<27;n++){const L=n*.042;let d='';for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=v[j][i],b=v[j][i+1],c=v[j+1][i+1],e=v[j+1][i],p=[],t=(m,o)=>(L-m)/(o-m);if(a>L!=b>L)p.push([i+t(a,b),j]);if(b>L!=c>L)p.push([i+1,j+t(b,c)]);if(e>L!=c>L)p.push([i+t(e,c),j+1]);if(a>L!=e>L)p.push([i,j+t(a,e)]);for(let q=0;q+1<p.length;q+=2)d+=`M${Math.round(p[q][0]*G*10)/10} ${Math.round(p[q][1]*G*10)/10}L${Math.round(p[q+1][0]*G*10)/10} ${Math.round(p[q+1][1]*G*10)/10}`}o[+(n%5==0)]+=d}
  return`<g class="cv2"><path class="l1" d="${o[0]}"/><path class="l2" d="${o[1]}"/></g>`});const[px,py]=PK[0];
return(temEl(s,c.th,'li')?arte(L)+`<i class="veu"></i>`:'')+(ca?arte(`<path d="M700 1010C860 930 1010 1010 1130 860S1230 560 ${px} ${py}" fill="none" stroke-width="8" stroke-linecap="round" stroke-dasharray="1 24" style="stroke:var(--ac)"/><g style="fill:var(--ac)"><circle cx="700" cy="1010" r="14"/><path d="M${px} ${py}c-52-66-70-92-70-126a70 70 0 0 1 140 0c0 34-18 60-70 126z"/></g><path d="M${px-7} ${py-172}h14v24h22v13h-22v42h-14v-42h-22v-13h22z" style="fill:var(--bg)"/>`)+zona(px-90,py-210,180,220,'',1):'')+topoN(s,c,'rv',0,1920,56)+blocoN(0,ca||k=='c'&&temEl(s,c.th,'li')?1080:1920,temTopo(s,c)?122:44,1036,textoN(s,c))}
