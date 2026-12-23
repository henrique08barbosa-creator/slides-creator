/* ---- estilo Chama: ilustração a traço (casa, campo, raios) + chamas desenhadas em canvas ---- */
function chamaCSS(){const TI='#21143d',R=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)},f=n=>Math.round(n*10)/10,L=(a,b,t)=>a+(b-a)*t,P=(a,b,t)=>[L(a[0],b[0],t),L(a[1],b[1],t)],pt=p=>f(p[0])+' '+f(p[1]),poly=a=>'M'+a.map(pt).join('L')+'Z';let n=0;const r=()=>R(++n);
const svg=x=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080'>${x}</svg>`)}")`;
const tr=(d,w=2.4,o=1,c=TI)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"${o<1?` opacity="${o}"`:''}/>`;
// raio: cunha de pincel que sai de trás da casa
const CX=455,CY=600,cunha=(a,w,r0,r1,c,o)=>{const p=(an,ra)=>[CX+Math.cos(an)*ra,CY+Math.sin(an)*ra],m=(r0+r1)/2;return`<path d="M${pt(p(a,r0))}Q${pt(p(a-w*.62,m))} ${pt(p(a-w/2,r1))}L${pt(p(a+w/2,r1))}Q${pt(p(a+w*.55,m))} ${pt(p(a,r0))}Z" fill="${c}" opacity="${f(o*100)/100}"/>`};
const COR=['#7df6f2','#3fe3ee','#17c6ec','#1c9fe9','#2f7fe6','#6a66dc','#7f6fe0'];
let ceu=`<defs><radialGradient id="c" gradientUnits="userSpaceOnUse" cx="${CX}" cy="${CY}" r="1560"><stop offset="0" stop-color="#8ff8f0"/><stop offset=".2" stop-color="#2fd9ee"/><stop offset=".45" stop-color="#1ba6ea"/><stop offset=".72" stop-color="#3a78e2"/><stop offset="1" stop-color="#6558d0"/></radialGradient></defs><rect width="1920" height="1080" fill="url(#c)"/>`;
for(let i=0;i<46;i++){const a=Math.PI+(i+r()*.6)/46*Math.PI*1.06-.05;ceu+=cunha(a,.028+r()*.06,120+r()*160,2100,COR[i%2?5+(i%4>1):r()*4|0],i%2?.34+r()*.2:.30+r()*.35)}
for(let i=0;i<170;i++){const a=Math.PI+r()*Math.PI*1.05-.03,r0=330+r()*1050;ceu+=cunha(a,.004+r()*.012,r0,r0+140+r()*420,COR[r()*7|0],.3+r()*.4)}
let raios='';for(let i=0;i<17;i++){const a=Math.PI+(i+.3+r()*.5)/17*Math.PI;raios+=cunha(a,.02+r()*.035,170,1500+r()*600,i%3?'#b9fff4':'#fff3b8',.30+r()*.25)}
// morros com hachura
const morro=(id,top,cor,lin,manchas)=>{let s=`<clipPath id="${id}"><path d="${top}V1080H0Z"/></clipPath><path d="${top}V1080H0Z" fill="${cor}"/><g clip-path="url(#${id})">`;for(const[x,y,w,h,c,o]of manchas)s+=`<path d="M${x} ${y}q${f(w*.3)} ${-h} ${w} ${f(-h*.2)}q${f(-w*.2)} ${h} ${f(-w*.55)} ${f(h*.9)}q${f(-w*.3)} ${f(-h*.1)} ${f(-w*.45)} ${f(-h*.7)}Z" fill="${c}" opacity="${o}"/>`;return s+lin+`</g>`+tr(top,4)};
const hach=(q,x0,x1,y0,y1,l,k,w=1.8,o=.5)=>{let d='';for(let i=0;i<q;i++){const x=L(x0,x1,r()),y=L(y0,y1,r()),a=l*(.5+r());d+=`M${f(x)} ${f(y)}q${f(a*.5)} ${f(a*k*.2)} ${f(a)} ${f(a*k)}`}return tr(d,w,o)};
let chao=morro('m1','M700 760C860 742 940 716 1040 690 1090 650 1150 640 1220 628 1290 590 1360 616 1420 606 1500 588 1560 604 1620 612 1690 626 1740 668 1800 684 1850 694 1890 690 1920 694','#5f63cf',hach(230,1000,1840,620,790,46,.55,2,.55)+hach(70,1050,1750,640,760,60,-.4,2,.35),[[1090,720,260,70,'#e98a5c',.75],[1330,690,300,80,'#8f7be0',.8],[1480,740,330,70,'#2f62d8',.8],[1610,680,160,40,'#f0a070',.7]]);
const moita=(x0,x1,y,a,c)=>{let d=`M${x0} ${y+40}`,t='';for(let x=x0;x<x1;){const w=20+r()*24,h=a*(.6+r()*.7);d+=`Q${f(x+w*.1)} ${f(y-h)} ${f(x+w/2)} ${f(y-h*.9)}T${f(x+w)} ${f(y-r()*6)}`;t+=`M${f(x+w*.3)} ${f(y-h*.45)}q7 -7 13 1M${f(x+w*.5)} ${f(y-h*.1)}q6 -6 12 0`;x+=w}return`<path d="${d}V${y+60}H${x0}Z" fill="${c}" stroke="${TI}" stroke-width="3" stroke-linejoin="round"/>`+tr(t,2,.6)};
chao+=moita(740,1090,742,30,'#5a4a9c')+moita(-20,225,742,34,'#a8456a');
chao+=morro('m2','M0 770C70 742 140 750 215 772M720 790C900 742 1100 730 1300 762 1500 792 1720 744 1920 736'.replace('M720 790C','C420 800 560 806 720 790 '),'#8a78dc',hach(260,740,1920,760,900,58,.16,2,.45)+hach(50,0,200,770,850,40,.3,2,.5),[[770,800,330,46,'#f2a27a',.85],[1120,810,360,50,'#3f6fe2',.85],[1450,800,420,46,'#f0a88a',.65],[1300,850,460,40,'#2f5fd6',.7],[-30,800,190,40,'#ff7a44',.9]]);
chao+=moita(745,1010,838,28,'#4f48a4')+moita(1130,1330,846,22,'#4a56b8')+moita(-20,205,838,28,'#8c3f78');
// campo com faixas de luz que saem da casa
chao+=`<clipPath id="cp"><path d="M0 846C420 826 800 838 1100 852S1660 874 1920 862V1080H0Z"/></clipPath><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8f8be6"/><stop offset="1" stop-color="#4a5fd2"/></linearGradient><g clip-path="url(#cp)"><rect y="800" width="1920" height="280" fill="url(#g)"/>`;
[[-420,130,'#ff6a3a'],[-250,60,'#ffb184'],[-120,150,'#ff5f34'],[90,46,'#ffb98c'],[190,50,'#ff8a4e'],[330,120,'#ffbe94'],[520,40,'#5f8df0'],[590,100,'#ff7a44'],[780,130,'#ffb08a'],[1010,90,'#7f8cf0'],[1180,150,'#ff8250'],[1520,130,'#6fa0f6'],[1760,190,'#ff7c48']].forEach(([x,w,c])=>{const a=L(455,x+w/2,.2);chao+=`<path d="M${f(a-w*.09)} 820L${x} 1090H${x+w}L${f(a+w*.09)} 820Z" fill="${c}" opacity=".78"/>`});
{let d='',e='';for(let i=0;i<620;i++){const y=868+Math.pow(r(),1.2)*205,x=r()*1920,h=8+(y-860)*.10+r()*8,l=(x<455?-1:1)*(2+r()*8);(i%2?d+=1&&`M${f(x)} ${f(y)}q${f(l*.2)} ${f(-h*.6)} ${f(l)} ${f(-h)}`:e+=`M${f(x)} ${f(y)}q${f(l*.2)} ${f(-h*.6)} ${f(l)} ${f(-h)}`)}chao+=tr(d.replace(/^1/,''),2,.6)+tr(e,2.2,.5,'#e9e2ff')}
chao+='</g>';{let d='';for(let i=0;i<150;i++){const x=1040+i*6+r()*4,y=852+(x-1040)*.022-Math.max(0,x-1500)*.03;d+=`M${f(x)} ${f(y+10)}l${f(5+r()*5)} ${f(-14-r()*12)}`}chao+=tr(d,2.4,.8)}

/* casa: tudo sai de dois pontos de fuga, inclusive janelas, porta e tijolos */
const AR='#f0dfb6',MD='#c78d83',MC='#dfaea0',ME='#7d4650',ES='#2b1a3a',TE='#cc4f56';
const face=(x0,t0,b0,x1,t1,b1)=>{const h0=b0-t0,h1=b1-t1,X=u=>x0+(x1-x0)*(u*h0/(u*h0+(1-u)*h1)),y=(x,v)=>{const s=(x-x0)/(x1-x0);return L(L(t0,t1,s),L(b0,b1,s),v)};return{X,p:(x,v)=>[x,y(x,v)],q:(a,b,v,w)=>[[a,y(a,v)],[b,y(b,v)],[b,y(b,w)],[a,y(a,w)]]}};
const FE=face(200,646,832,437,636,866),FD=face(437,636,866,735,648,836);
const A=[303,432],B=[629,482],C=[771,652],D=[446,640],RH=1.14,T=(u,v)=>P(P(A,B,u*RH/(u*RH+1-u)),P(D,C,u*RH/(u*RH+1-u)),v);
let casa='';const ch=(pol,c,w=3.4)=>`<path d="${poly(pol)}" fill="${c}"${w?` stroke="${TI}" stroke-width="${w}" stroke-linejoin="round"`:''}/>`;
const hp=(pol,ds,w,o,c)=>{const id='h'+(++n);casa+=`<clipPath id="${id}"><path d="${poly(pol)}"/></clipPath><g clip-path="url(#${id})">${tr(ds,w,o,c)}</g>`};
const PE=[[200,646],[303,456],[437,636],[437,866],[200,832]],PD=[[437,636],[735,648],[735,836],[437,866]];
casa+=ch(PE,AR,0)+ch(PD,AR,0);
// hachura sempre no mesmo sentido: densa sob o telhado e nas quinas, rala no meio
const tq=(x,y,l)=>`M${f(x)} ${f(y)}l${f(-l*.62)} ${f(l)}`;
{let d='';for(let i=0;i<=38;i++){const t=i/38;d+=tq(L(303,437,t)+4,L(470,646,t),30+r()*30);if(i<34)d+=tq(L(309,206,t),L(468,650,t),16+r()*18)}for(let i=0;i<44;i++)d+=tq(439,640+i*5.1,14+r()*18)+(i%2?tq(208+r()*6,650+i*4,9+r()*8):'');for(let i=0;i<34;i++)d+=tq(205+i*7+r()*4,806+i*.9+r()*8,18+r()*22);hp(PE,d,1.7,.62);
 d='';for(let i=0;i<46;i++)d+=tq(222+r()*200,650+r()*165,9+r()*8);hp(PE,d,1.5,.34)}
{let d='';for(let i=0;i<62;i++)d+=tq(444+i*4.9,640+i*.2,20+r()*24);for(let i=0;i<36;i++)d+=tq(738,654+i*5.2,12+r()*18);for(let i=0;i<40;i++)d+=tq(446+i*7.4+r()*4,836-i*.7+r()*8,16+r()*20);hp(PD,d,1.7,.62);
 d='';for(let i=0;i<46;i++)d+=tq(450+r()*275,690+r()*120,9+r()*8);hp(PD,d,1.5,.34)}
casa+=tr('M200 640V832L437 866 735 836V648M437 640V866',4);
// abertura com batente em profundidade: k=1 mostra o batente da esquerda, k=-1 o da direita
const vao=(F,a,b,v,w,k,e,t)=>{const o=F.q(a,b,v,w),i=k>0?F.q(a+e,b-3,v+t,w):F.q(a+3,b-e,v+t,w);return{o,i}};
const jan=(F,a,b,v,w,k,e)=>{const{o,i}=vao(F,a,b,v,w,k,e,.045),x0=i[0][0],x1=i[1][0],m=x0+(x1-x0)*(k>0?.47:.53),vm=v+(w-v)*.50,v0=v+.045;let s=ch(o,MD)+ch(k>0?[o[0],i[0],i[3],o[3]]:[o[1],i[1],i[2],o[2]],MC,2.6)+ch(i,ES,3);
 s+=`<path d="${poly([F.p(x0+3,L(v0,w,.40)),F.p(x0+(x1-x0)*.62,v0+.01),F.p(x0+(x1-x0)*.9,v0+.01),F.p(x0+3,L(v0,w,.66))])}" fill="#5d4a86" opacity=".55"/>`;
 s+=tr(`M${pt(F.p(m,v0+.03))}L${pt(F.p(m,w-.03))}M${pt(F.p(x0+4,vm))}L${pt(F.p(x1-4,vm))}`,8.5)+tr(`M${pt(F.p(m,v0+.012))}L${pt(F.p(m,w-.01))}M${pt(F.p(x0+2,vm))}L${pt(F.p(x1-2,vm))}`,4,1,MC);
 return s+ch(F.q(a-8,b+7,w,w+.05),MC,3)};
casa+=jan(FE,264,344,.10,.62,1,13)+jan(FD,612,670,.19,.66,-1,9)+ch(FE.q(294,318,-.55,-.28),MC,3)+ch(FE.q(302,311,-.51,-.32),ES,2);
// porta: batente, tábuas e sombra do vão
{const{o,i}=vao(FD,488,562,.17,1,-1,11,.055),x0=i[0][0],x1=i[1][0];casa+=ch(o,MD)+ch([o[1],i[1],i[2],o[2]],MC,2.6)+ch(i,ME,3);let d='';for(let k=1;k<6;k++){const X=L(x0,x1,k/6);d+=`M${pt(FD.p(X,.235))}L${pt(FD.p(X,.995))}`}casa+=tr(d,2,.85);d='';for(let k=0;k<34;k++){const X=L(x0+3,x1-3,r()),v=.26+r()*.6;d+=`M${pt(FD.p(X,v))}L${pt(FD.p(X,v+.05+r()*.08))}`}casa+=tr(d,1.3,.5);
 casa+=ch(FD.q(x0,x1,.225,.265),ES,0)+tr(`M${pt(FD.p(x1-9,.60))}L${pt(FD.p(x1-9,.68))}`,6)+`<circle cx="${f(x1-9)}" cy="${f(FD.p(x1-9,.61)[1])}" r="3" fill="${MC}"/>`}
// telhado: um tom só, fiadas de telha em ondas contínuas
casa+=ch([A,B,C,D],TE,0);const NR=6,NC=10;
{let h='',luz='';for(let i=0;i<NR;i++)for(let k=0;k<74;k++){const u=(k+r()*.7)/74,v0=i/NR,q=(.35+r()*.5)/NR;h+=`M${pt(T(u,v0+.018))}L${pt(T(Math.max(0,u-.012),v0+.018+q))}`}hp([A,B,C,D],h,1.4,.38);
 for(let i=1;i<=NR;i++){const o=i%2*.5;let d='',e='';const j0=i==NR?0:-1;for(let j=j0;j<NC;j++){const a=(j+o)/NC,b=(j+o+1)/NC,v=i/NR-(i==NR?.012:.02),z=.062;d+=`${j==j0?'M'+pt(T(a,v)):''}C${pt(T(a+.018,v+z))} ${pt(T(b-.03,v+z))} ${pt(T(b,v))}`;e+=`M${pt(T(b,v))}L${pt(T(b-.012,v-.048))}`;luz+=`M${pt(T(a+.022,v+.012))}Q${pt(T((a+b)/2,v+.040))} ${pt(T(b-.03,v+.010))}`}
  if(i==NR)casa+=`<path d="${d}" fill="${TE}" stroke="${TI}" stroke-width="3" stroke-linejoin="round"/>`;else hp([A,B,C,D],d+e,3,1)}
 hp([A,B,C,D],luz,2,.55,'#ee8a84');casa+=tr('M'+pt(A)+'L'+pt(B)+'L'+pt(C),4)}
// cumeeira e beirais com sombra por baixo
{casa+=ch([[299,428],[631,479],[634,488],[304,439]],MC,3);let d='';for(let k=1;k<9;k++){const u=k/9,p=P([299,428],[631,479],u*RH/(u*RH+1-u));d+=`M${pt(p)}l3 10`}casa+=tr(d,2.2)}
casa+=ch([[302,448],[163,644],[201,644],[302,478]],ES,3)+ch([[302,426],[150,636],[155,646],[167,645],[302,448]],MC)+ch([[302,426],[449,638],[446,651],[432,648],[302,452]],MC)+tr('M302 428V450',2.6);
{let d='';for(let i=1;i<15;i++){const t=i/15;d+=`M${f(L(304,447,t)-2)} ${f(L(438,646,t))}l-7 1`}casa+=tr(d,1.4,.45)}
// chaminé: duas faces e topo saliente, assentada na água do telhado
{const e=[[563,430],[588,426],[588,506],[566,474],[563,473]],d=[[588,426],[617,430],[617,510],[588,506]];casa+=ch(e,'#a8606a')+ch(d,MC);let t='';const ye=(x,k)=>426+k*13+(588-x)*.16*(1-k*.09),yd=(x,k)=>426+k*13+(x-588)*.137;
 for(let k=1;k<6;k++){if(k<4)t+=`M563 ${f(ye(563,k))}L588 ${f(ye(588,k))}`;else t+=`M${f(563+(k-3)*8)} ${f(ye(571,k))}L588 ${f(ye(588,k))}`;t+=`M588 ${f(yd(588,k))}L617 ${f(yd(617,k))}`}
 for(let k=0;k<6;k++){const x=k%2?598:607,z=k%2?572:579;t+=`M${x} ${f(yd(x,k))}v13`;if(k<4)t+=`M${z} ${f(ye(z,k))}v12`}casa+=tr(t,2.2);
 casa+=ch([[553,413],[588,407],[588,426],[553,431]],'#a8606a')+ch([[588,407],[627,413],[627,432],[588,426]],MC)}
// capim solto no pé da casa: lâminas curvas em tufos
{let d='';for(let i=0;i<118;i++){const x=176+i*5.02+r()*4,y=x<437?L(832,866,(x-200)/237):L(866,836,(x-437)/298);if(x>492&&x<558&&r()<.8)continue;const h=14+r()*r()*40,k=(r()-.35)*24,w=1.8+r()*1.8;d+=`M${f(x-w)} ${f(y+9)}Q${f(x-w+k*.2)} ${f(y-h*.5)} ${f(x+k)} ${f(y-h)}Q${f(x+w+k*.35)} ${f(y-h*.4)} ${f(x+w)} ${f(y+9)}Z`}casa+=`<path d="${d}" fill="${TI}"/>`}
const ramo=(x,y,h,k)=>{let d=`M${x} ${y}Q${f(x+k*8)} ${f(y-h*.5)} ${f(x+k*20)} ${f(y-h)}`,o='';for(let i=1;i<6;i++){const t=i/6,X=x+k*20*t*t+k*8*t*(1-t)*2,Y=y-h*t,q=h*.2*(1.15-t*.5);for(const l of[-1,1])o+=`M${f(X)} ${f(Y)}q${f(l*q*.35)} ${f(-q*.75)} ${f(l*q)} ${f(-q*.8)}q${f(-l*q*.1)} ${f(q*.7)} ${f(-l*q)} ${f(q*.8)}Z`}return tr(d,3.5,1,'#1d1a55')+`<path d="${o}" fill="#27267a" stroke="${TI}" stroke-width="1.6"/>`};
[[60,1085,150,1],[108,1085,105,-1],[24,1085,90,-1],[262,1090,84,1],[776,1088,96,1],[812,1088,66,-1],[1316,1088,120,-1],[1356,1088,150,1],[1410,1088,96,1],[1882,1088,150,-1],[1908,1088,105,1]].forEach(a=>casa+=ramo(...a));
return`.s-fg .ca{background-image:${svg(ceu+chao)}}.s-fg .cr{background-image:${svg(raios)}}.s-fg .cc2{background-image:${svg(casa)}}`}

// Chamas desenhadas: silhuetas em curva contínua que ondulam de baixo para cima. Autossuficiente, pois vai junto no HTML exportado.
function fgfire(){if(window.__fgf)return;window.__fgf=1;
  // cada linha: ponto inicial e depois trincas de Bézier (c1 c2 ponto)
  const F=[300,1000, 190,1022,92,984,64,905, 38,825,100,765,96,690, 95,630,72,585,46,528, 94,560,124,602,137,650, 156,600,108,520,124,448, 134,392,156,362,190,338, 160,400,158,450,174,500, 184,540,204,560,226,556, 256,550,270,500,267,440, 262,380,264,328,302,280, 345,232,372,196,374,142, 402,215,372,268,336,310, 306,345,316,388,352,412, 388,436,432,436,456,404, 474,376,470,344,464,300, 494,330,504,370,512,408, 520,446,542,464,568,454, 600,440,592,382,581,332, 568,270,518,216,448,172, 530,176,612,212,634,300, 648,360,628,414,646,450, 656,472,680,464,689,430, 702,380,666,322,679,250, 696,146,786,70,900,40, 836,96,746,150,736,235, 728,310,750,378,784,392, 818,402,836,366,833,320, 832,285,826,256,812,222, 852,258,862,310,851,360, 842,405,856,432,892,433, 928,432,946,406,926,372, 898,338,850,314,880,256, 888,316,938,346,960,396, 966,412,974,408,980,396, 1004,378,1018,350,1024,306, 1034,366,992,420,996,474, 1000,524,1006,564,1034,572, 1066,578,1068,530,1061,490, 1056,460,1046,440,1036,416, 1092,436,1118,480,1110,530, 1104,566,1092,592,1110,598, 1138,592,1148,540,1132,466, 1174,526,1170,590,1156,640, 1140,690,1142,734,1178,735, 1218,734,1234,698,1230,632, 1262,690,1254,742,1228,784, 1198,834,1246,862,1249,922, 1250,985,1196,1018,1130,1004, 1080,996,1040,980,1010,960],
    R=[300,990, 170,980,112,905,130,830, 150,768,134,735,152,672, 172,730,190,765,212,740, 246,700,214,640,238,560, 256,612,280,600,298,556, 330,496,304,430,336,362, 346,432,382,498,442,490, 484,478,478,430,492,372, 504,440,526,502,582,496, 642,490,704,500,744,456, 790,414,776,440,802,388, 806,450,832,484,884,470, 932,456,936,430,956,402, 948,480,962,556,1008,610, 1048,652,1080,636,1106,600, 1084,690,1104,740,1132,782, 1166,830,1150,900,1120,970, 1090,980,1050,980,1010,960],
    O=[[288,486, 270,410,284,340,326,290, 346,262,360,236,368,196, 374,258,342,290,317,330, 292,372,322,424,288,486],[612,440, 616,382,614,330,590,285, 570,248,528,212,488,192, 562,200,612,245,621,310, 630,362,630,404,612,440],[712,452, 690,380,688,310,702,245, 716,168,776,106,852,70, 784,120,726,170,719,245, 712,320,738,392,712,452],[150,600, 168,540,128,490,142,440, 148,402,160,382,174,364, 154,420,152,460,163,505, 174,548,172,574,150,600],[94,912, 82,850,122,800,118,722, 144,800,108,850,136,934, 120,936,102,928,94,912],[1212,950, 1226,886,1178,850,1196,776, 1192,840,1236,870,1234,926, 1232,948,1222,956,1212,950],[1078,612, 1096,570,1090,520,1076,470, 1104,508,1098,560,1090,590, 1088,602,1084,610,1078,612],[842,452, 828,400,850,350,836,276, 858,330,838,392,858,440, 856,452,848,456,842,452]],
    G=[[92,300,0],[965,220,.35],[1180,290,.6],[1300,470,.2],[560,120,.8],[250,150,.5],[1010,170,.72]];
  // campo de onda suave: quanto mais alto o ponto, mais ele balança
  function onda(x,y,t,a){const h=Math.max(0,(960-y)/900),m=a*(3+27*Math.pow(h,1.25));return[x+m*(Math.sin(t*1.7+y*.0085+x*.0035)+.38*Math.sin(t*2.9+y*.017-x*.006)),y+m*.42*Math.sin(t*1.35+x*.0105+y*.004)]}
  function traca(c,p,t,a){c.moveTo(...onda(p[0],p[1],t,a));for(let i=2;i<p.length;i+=6)c.bezierCurveTo(...onda(p[i],p[i+1],t,a),...onda(p[i+2],p[i+3],t,a),...onda(p[i+4],p[i+5],t,a));c.closePath()}
  function pinta(c,t){c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,960,800);c.setTransform(.5733,0,0,.5733,90,130);c.lineJoin='round';const g=(...k)=>{const q=c.createLinearGradient(0,60,0,1000);k.forEach((v,i)=>q.addColorStop(i/(k.length-1),v));return q};
    c.beginPath();traca(c,F,t,1);c.strokeStyle='rgba(255,240,170,.28)';c.lineWidth=34;c.stroke();c.strokeStyle='#fff0b4';c.lineWidth=11;c.stroke();c.fillStyle=g('#ff7a2c','#ff6a2a','#fb5426','#f4472a','#ef3b2c');c.fill();
    c.save();c.clip();c.beginPath();traca(c,R,t-.25,.9);c.fillStyle=g('#ee2f2c','#ec2a2e','#e2222f','#dc2030');c.fill();
    c.beginPath();O.forEach(p=>traca(c,p,t-.08,1));c.fillStyle=g('#ffc04a','#ffa838','#ff9432');c.fill();c.restore();
    G.forEach(([a,b,k],i)=>{const p=(t*.13+k)%1,X=a+Math.sin(p*6+i)*22,Y=b+70-p*190,s=(1-p*.45)*(i%2?1.25:1.6),z=i%2?1:-1;c.save();c.globalAlpha=Math.min(1,p*6)*Math.min(1,(1-p)*3);c.translate(X,Y);c.rotate(z*(.2+Math.sin(t*1.6+i)*.25));c.scale(s*z,s);c.beginPath();c.moveTo(-6,34);c.bezierCurveTo(14,18,-12,-4,8,-36);c.bezierCurveTo(6,-8,24,14,-6,34);c.closePath();c.strokeStyle='#fff0b4';c.lineWidth=6;c.stroke();c.fillStyle='#fb5a28';c.fill();c.restore()})}
  const parado=matchMedia('(prefers-reduced-motion:reduce)').matches;let u=0;
  function loop(ts){requestAnimationFrame(loop);if(ts-u<30)return;u=ts;document.querySelectorAll('canvas.fcv').forEach(c=>{const mini=c.closest('.tb');if((mini||parado)&&c.dataset.s)return;const pg=c.closest('.pg');if(pg&&!pg.classList.contains('on')&&document.documentElement.classList.contains('js')){if(!c.dataset.s){pinta(c.getContext('2d'),1.2);c.dataset.s=1}return}if(!mini){const r=c.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return}pinta(c.getContext('2d'),mini||parado?1.2:ts/1000);c.dataset.s=1})}
  requestAnimationFrame(loop)}
const CENA='<i class="scn ca"></i><i class="scn cr"></i><canvas class="fcv" width="960" height="800"></canvas><i class="scn cc2"></i><i class="fgv"></i>';
