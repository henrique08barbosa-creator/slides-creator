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

/* casa */
const A=[303,432],B=[640,468],C=[772,650],D=[440,634];// água do telhado: cumeeira A-B, beiral D-C
const T=(u,v)=>P(P(A,B,u),P(D,C,u),v),VM=['#d8453f','#e2564a','#c93a3b','#e8654f','#d14a48'];
let casa=`<path d="M200 640L303 462 437 636V862L200 842Z" fill="#fdeecb"/><path d="M437 636H735V838L437 862Z" fill="#f3d9a4"/>`;
const hp=(pol,ds,w,o)=>{const id='h'+(++n);casa+=`<clipPath id="${id}"><path d="${poly(pol)}"/></clipPath><g clip-path="url(#${id})">${tr(ds,w,o)}</g>`};
{let d='';for(let i=0;i<34;i++){const t=i/34;d+=`M${f(L(303,440,t))} ${f(L(476,646,t))}l${f(-12-r()*16)} ${f(30+r()*26)}M${f(L(303,196,t))} ${f(L(476,646,t))}l${f(8+r()*10)} ${f(18+r()*16)}`}for(let i=0;i<46;i++)d+=`M437 ${f(650+i*4.6)}l${f(-14-r()*26)} ${f(8+r()*8)}M200 ${f(650+i*4.3)}l${f(8+r()*12)} ${f(5+r()*4)}`;for(let i=0;i<70;i++)d+=`M${f(210+r()*215)} ${f(640+r()*200)}l-7 9`;hp([[200,640],[303,462],[437,636],[437,862],[200,842]],d,1.7,.5)}
{let d='';for(let x=440;x<738;x+=4.6)d+=`M${f(x)} 640l${f(-3-r()*4)} ${f(16+r()*26)}`;for(let i=0;i<40;i++)d+=`M735 ${f(652+i*4.8)}l${f(-10-r()*22)} ${f(6+r()*6)}M439 ${f(660+i*5)}l${f(8+r()*10)} ${f(-4-r()*4)}`;for(let i=0;i<70;i++)d+=`M${f(445+r()*285)} ${f(670+r()*160)}l-7 9`;hp([[437,636],[735,646],[735,838],[437,862]],d,1.7,.5)}
casa+=tr('M200 640V842L437 862 735 838V648M437 640V862',4);
// telhado
casa+=`<path d="${poly([A,B,C,D])}" fill="#d8453f"/>`;const NR=8,NC=13;
for(let i=NR-1;i>=0;i--)for(let j=-1;j<NC;j++){const o=i%2*.5,a=Math.max(0,(j+o)/NC),b=Math.min(1,(j+o+1)/NC);if(b<=a)continue;const v0=i/NR,v1=(i+1)/NR,p=T(a,v0),q=T(b,v0),s=T(b,v1-.03),u=T(a,v1-.03),m=T((a+b)/2,v1+.055);
 casa+=`<path d="M${pt(p)}L${pt(q)}L${pt(s)}Q${pt(m)} ${pt(u)}Z" fill="${VM[r()*5|0]}" stroke="${TI}" stroke-width="2.6" stroke-linejoin="round"/>`;let d='';for(let k=1;k<6;k++){const g=L(a,b,k/6);d+=`M${pt(T(g,v0+.012))}L${pt(T(g+.004,v0+.03+r()*.05))}`}casa+=tr(d,1.5,.55)+tr(`M${pt(T(L(a,b,.25),v1-.035))}Q${pt(T((a+b)/2,v1-.005))} ${pt(T(L(a,b,.7),v1-.035))}`,2,.5,'#ff9c80')}
casa+=tr(poly([A,B,C,D]),4)+`<path d="M440 634L772 650 772 662 440 646Z" fill="#a52f35" stroke="${TI}" stroke-width="3" stroke-linejoin="round"/>`;
// beirais da frente
casa+=`<path d="M303 432L158 636 196 644 303 484 420 640 440 634Z" fill="#6a2236" stroke="${TI}" stroke-width="3.5" stroke-linejoin="round"/><path d="M303 424L446 630 436 642 303 450 168 642 152 638Z" fill="#ef7a5c" stroke="${TI}" stroke-width="3.5" stroke-linejoin="round"/>`;
// chaminé
casa+=`<path d="M560 428H618V492L560 484Z" fill="#c9604e" stroke="${TI}" stroke-width="3.5"/><path d="M552 408H626V430H552Z" fill="#e58a6a" stroke="${TI}" stroke-width="3.5"/>`+tr('M560 446H618M560 464H618M579 430V446M601 430V446M590 446V464M572 464V482M604 464V488',2.4);
// janelas acesas e porta
const jan=(x,y,w,h)=>`<rect x="${x-9}" y="${y-9}" width="${w+18}" height="${h+18}" fill="#b0563f" stroke="${TI}" stroke-width="3.5"/><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#ffd257"/><path d="M${x} ${y+h}V${f(y+h*.45)}L${x+w} ${f(y+h*.12)}V${y+h}Z" fill="#ffb53c"/>${tr(`M${x+w/2} ${y}V${y+h}M${x} ${f(y+h*.44)}H${x+w}`,7,1,'#8a3a34')}<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${TI}" stroke-width="3"/><path d="M${x-16} ${y+h+9}h${w+32}v9h${-w-32}z" fill="#d98263" stroke="${TI}" stroke-width="3"/>`;
casa+=jan(268,676,68,96)+jan(616,698,50,78)+`<rect x="293" y="542" width="22" height="42" fill="#ffd257" stroke="${TI}" stroke-width="4"/>`+tr('M304 542V584',3);
casa+=`<path d="M484 684H566V851L484 858Z" fill="#7a3040" stroke="${TI}" stroke-width="3.5"/><path d="M494 696H556V852L494 857Z" fill="#c2603f" stroke="${TI}" stroke-width="3"/>`+tr('M506 698V855M518 698V854M530 698V853M543 698V853',2,.7)+`<circle cx="547" cy="776" r="4.5" fill="#ffe08a" stroke="${TI}" stroke-width="2"/>`;
// capim no pé da casa e ramos na frente
{let d='';for(let i=0;i<330;i++){const x=178+i*1.78,y=x<437?L(846,868,(x-200)/237):L(868,842,(x-437)/298);if(x>488&&x<562&&r()<.75)continue;d+=`M${f(x)} ${f(y+8)}q${f((r()-.5)*5)} ${f(-12-r()*8)} ${f((r()-.45)*20)} ${f(-18-r()*24)}`}casa+=tr(d,2.6)}
const ramo=(x,y,h,k)=>{let d=`M${x} ${y}Q${f(x+k*8)} ${f(y-h*.5)} ${f(x+k*20)} ${f(y-h)}`,o='';for(let i=1;i<6;i++){const t=i/6,X=x+k*20*t*t+k*8*t*(1-t)*2,Y=y-h*t,q=h*.2*(1.15-t*.5);for(const l of[-1,1])o+=`M${f(X)} ${f(Y)}q${f(l*q*.35)} ${f(-q*.75)} ${f(l*q)} ${f(-q*.8)}q${f(-l*q*.1)} ${f(q*.7)} ${f(-l*q)} ${f(q*.8)}Z`}return tr(d,3.5,1,'#1d1a55')+`<path d="${o}" fill="#27267a" stroke="${TI}" stroke-width="1.6"/>`};
[[60,1085,150,1],[108,1085,105,-1],[24,1085,90,-1],[262,1090,84,1],[776,1088,96,1],[812,1088,66,-1],[1316,1088,120,-1],[1356,1088,150,1],[1410,1088,96,1],[1882,1088,150,-1],[1908,1088,105,1]].forEach(a=>casa+=ramo(...a));
return`.s-fg .ca{background-image:${svg(ceu+chao)}}.s-fg .cr{background-image:${svg(raios)}}.s-fg .cc2{background-image:${svg(casa)}}`}

// Chamas desenhadas: contorno em curvas com línguas que balançam. Autossuficiente, pois vai junto no HTML exportado.
function fgfire(){if(window.__fgf)return;window.__fgf=1;
  const V=[[186,712],[140,604],[166,512],[236,446],[338,386],[420,398],[520,384],[628,388],[682,438],[738,486],[786,588],[742,716]],
    K=[[92,520,-.35,60],[118,404,-.10,70],[204,292,.34,90],[322,176,.42,140],[380,286,-.30,70],[424,196,-.42,130],[604,96,.52,190],[668,276,.36,90],[730,336,.30,80],[794,410,.26,80],[838,560,.40,60]],
    G=[[150,330,.0],[690,250,.35],[742,300,.6],[262,190,.2],[520,150,.8],[826,420,.5],[70,470,.7]],C=[455,650];
  function forma(x,t,ev,et,fa,amp){const mv=(p,i)=>[C[0]+(p[0]-C[0])*ev+Math.sin(t*1.7+i*1.9+fa)*5*amp,C[1]+(p[1]-C[1])*ev+Math.sin(t*2.1+i*2.7+fa)*6*amp];const vs=V.map(mv);x.beginPath();x.moveTo(...vs[0]);
    K.forEach(([a,b,g,h],i)=>{const w=Math.sin(t*2.3+i*1.7+fa),w2=Math.sin(t*3.7+i*2.9+fa),e=et,tx=C[0]+(a-C[0])*e+(w*17+w2*6)*amp*(h/110+.35),ty=C[1]+(b-C[1])*e-(Math.sin(t*2.9+i*2.3+fa)*.5+.1)*h*.20*amp,an=g+w*.30*amp+w2*.10*amp,dx=Math.sin(an),dy=-Math.cos(an),p=vs[i],q=vs[i+1],alt=Math.hypot(tx-(p[0]+q[0])/2,ty-(p[1]+q[1])/2),bx=-Math.sign(g||1)*alt*.13,lg=Math.abs(q[0]-p[0])*.5+10;
      const lado=i<2?[-14,-lg*.5]:i>8?[lg*.7,14]:[lg*.8,8],l2=i<2?[-lg*.3,10]:i>8?[lg*.3,-lg*.5]:[-lg*.8,8];
      x.bezierCurveTo(p[0]+lado[0],p[1]+lado[1],tx-dx*alt*.55+bx-9,ty-dy*alt*.5,tx,ty);x.bezierCurveTo(tx-dx*alt*.42+bx+17,ty-dy*alt*.40,q[0]+l2[0],q[1]+l2[1],q[0],q[1])});x.closePath()}
  function pinta(x,t){x.clearRect(0,0,960,800);x.lineJoin='round';const g=(a,b,c)=>{const q=x.createLinearGradient(0,130,0,640);q.addColorStop(0,a);q.addColorStop(.5,b);q.addColorStop(1,c);return q};
    forma(x,t,1,1,0,1);x.strokeStyle='rgba(255,246,190,.55)';x.lineWidth=20;x.stroke();x.strokeStyle='#fff1ae';x.lineWidth=9;x.stroke();x.fillStyle=g('#ff8a2e','#ff5a26','#ee2f22');x.fill();x.strokeStyle='#a51d2a';x.lineWidth=2.6;x.stroke();
    forma(x,t,.90,.80,1.3,.9);x.fillStyle=g('#ffb03c','#ff8a2c','#fb4d25');x.fill();
    forma(x,t,.80,.64,2.6,.8);x.fillStyle=g('#ffe27a','#ffc648','#ff8f2e');x.fill();
    G.forEach(([a,b,f],i)=>{const p=(t*.16+f)%1,X=a+Math.sin(p*7+i)*14,Y=b-p*110,s=(1-p*.55)*(i%2?1:1.35),k=i%2?1:-1;x.save();x.globalAlpha=Math.min(1,p*7)*Math.min(1,(1-p)*3);x.translate(X,Y);x.rotate(k*(.25+Math.sin(t*2+i)*.2));x.scale(s*k,s);x.beginPath();x.moveTo(0,26);x.bezierCurveTo(-14,10,10,-2,-2,-26);x.bezierCurveTo(22,-6,8,12,0,26);x.closePath();x.strokeStyle='#fff1ae';x.lineWidth=5;x.stroke();x.fillStyle='#ff6a28';x.fill();x.strokeStyle='#a51d2a';x.lineWidth=1.8;x.stroke();x.restore()})}
  const parado=matchMedia('(prefers-reduced-motion:reduce)').matches;let u=0;
  function loop(ts){requestAnimationFrame(loop);if(ts-u<30)return;u=ts;document.querySelectorAll('canvas.fcv').forEach(c=>{const mini=c.closest('.tb');if((mini||parado)&&c.dataset.s)return;const pg=c.closest('.pg');if(pg&&!pg.classList.contains('on')&&document.documentElement.classList.contains('js')){if(!c.dataset.s){pinta(c.getContext('2d'),1.2);c.dataset.s=1}return}if(!mini){const r=c.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return}pinta(c.getContext('2d'),mini||parado?1.2:ts/1000);c.dataset.s=1})}
  requestAnimationFrame(loop)}
const CENA='<i class="scn ca"></i><i class="scn cr"></i><canvas class="fcv" width="960" height="800"></canvas><i class="scn cc2"></i><i class="fgv"></i>';
