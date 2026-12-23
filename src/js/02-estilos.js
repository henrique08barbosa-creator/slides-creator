function sh(s,th,i,n,t){const e=x=>String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/\n/g,'<br>'),hi=x=>e(x).replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>');
const u=i||0,dc=th.dc||'full',st=th.st||'glow',num=String(u+1).padStart(2,'0'),tot=String(n||1).padStart(2,'0');
const c={e,hi,u,num,tot,th,t:t||'',F:dc=='full',O:dc!='none',vtx:hi(s.text)||'<i>Preencha o texto do versículo</i>',
lens:`<svg viewBox="0 0 420 420"><defs><clipPath id="cl${u}"><circle cx="150" cy="150" r="112"/></clipPath></defs><circle cx="215" cy="215" r="112" fill="currentColor" clip-path="url(#cl${u})"/><g fill="none" stroke="currentColor" stroke-width="2.5"><circle cx="150" cy="150" r="112"/><circle cx="215" cy="215" r="112"/><circle cx="280" cy="280" r="112"/></g></svg>`,
ar:`<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="square"><path d="M54 10 10 54M10 26v28h28"/></svg>`,
pl:(k,x)=>`<div class="pl ${k}">${x}</div>`,
hd:`<div class="hd"><b>${e(t||'')}</b><i></i><em>${num} / ${tot}</em></div>`,
sp:(r=>{const k=r.lastIndexOf(' ');return k>0?[r.slice(0,k),r.slice(k+1)]:[r,'']})(String(s.ref||''))};
const f={glow:st_glow,ed:st_ed,po:st_po,se:st_se,bc:st_bc,ci:st_ci,au:st_au,su:st_su,pp:st_pp,ct:st_ct,fg:st_fg,cc:st_cc}[st]||st_glow;
let v=vars(th);const fs=+s.fs||1;if(fs!=1)v+=`;--k:${th.k*fs}`+(th.vs&&s.t=='verse'?`;--vs:${Math.round(th.vs*fs)}px`:'');
return`<div class="sl s-${st} ${s.t}${s.al?' al-'+s.al:''}" style="${v}">${f(s,c)}</div>`}
function st_glow(s,c){const{e,hi,F,O,pl,lens,ar}=c,orb=k=>O?`<i class="orb ${k}"></i>`:'';let o='',b='',x='';
if(s.t=='cover'){o=orb('oc')+(F?pl('p1',lens)+pl('p2',ar):'');b=`<h1 class="dp hg">${e(s.sub)}</h1><div class="dp tt">${e(s.title)}</div>`}
else if(s.t=='verse'){const cv=c.sp[1],z=cv.length<=6?124:cv.length<=8?96:cv.length<=11?72:54;o=orb('ov')+(F?pl('p3',lens):'');x=`<div class="vl dp"><div class="bk">${e(c.sp[0])}</div><div class="cv" style="font-size:${z}px">${e(cv)}</div></div><div class="vd"></div><div class="vc"><div class="vt">${c.vtx}</div></div>`}
else if(s.t=='phrase'){o=orb('op')+(F?pl('p4',ar):'');b=`<div class="vt ph">${hi(s.text)}</div>`}
else{o=orb('oe')+(F?'<div class="bl"></div>':'');b=`<h2 class="dp">${e(s.main)}</h2>${F?`<div class="ar">${ar}</div>`:''}${s.sub?`<div class="dp tt" style="font-size:40px;opacity:.8">${e(s.sub)}</div>`:''}`}
return o+c.hd+x+(b?`<div class="bd">${b}</div>`:'')}
function st_ed(s,c){const{e,hi}=c;const ch=`<div class="rt"></div><div class="rb"></div>${s.t!='cover'&&c.t?`<div class="br"><i></i><span>${e(c.t)}</span></div>`:''}<div class="cn"><b>${c.num}</b> / ${c.tot}</div>`;let b;
if(s.t=='cover')b=`<h1 class="d1">${e(s.sub)}</h1><div class="ru"></div><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="vb"><div class="vr"></div><div><div class="vt">${c.vtx}</div><div class="kk">${e(s.ref)}</div></div></div>`;
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div><div class="ru"></div>`;
else b=`<h2>${e(s.main)}</h2><div class="ru"></div>${s.sub?`<div class="tt sb">${e(s.sub)}</div>`:''}`;
return(s.t=='cover'||s.t=='end'?`<div class="vv"><span>${e(c.t)}</span><i></i></div>`:'')+ch+`<div class="bd">${b}</div>`}
function st_po(s,c){const{e,hi}=c,cn=`<div class="tl">${e(c.t)}</div><div class="cn">${c.num} / ${c.tot}</div>`,bn=(x,top)=>{const z=Math.max(60,Math.min(170,Math.floor(1650/(Math.max(String(x).length,1)*.5))));return`<div class="bn" style="top:${top}px"><span style="font-size:${z}px">${e(x)}</span></div>`};
if(s.t=='cover')return cn+`<h1 class="g1">${e(s.sub)}</h1>`+bn(s.title,680);
if(s.t=='verse'){const r=String(s.ref||''),z=Math.min(140,Math.floor(1700/(Math.max(r.length,1)*.46)));return cn+`<div class="hb"><span style="font-size:${z}px">${e(r)}</span></div><div class="bd"><div class="vt">${c.vtx}</div></div>`}
if(s.t=='phrase')return cn+`<div class="bd"><div class="vt ph">${hi(s.text)}</div><i class="ul"></i></div>`;
const w=String(s.main||'').split(' '),a=w.shift();return cn+`<h1 class="g1 g2">${e(a)}</h1>`+bn(w.join(' ')||s.sub||'',700)}
function st_ci(s,c){const{e,hi}=c;let b;
if(s.t=='cover')b=`<h1 class="c1">${e(s.sub)}</h1><i class="ln"></i><div class="t1">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="vt">${c.vtx}</div><div class="rf">${e(s.ref)}</div>`;
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div><i class="ln"></i>`;
else b=`<h2>${e(s.main)}</h2><i class="ln"></i>${s.sub?`<div class="t1">${e(s.sub)}</div>`:''}`;
return`<i class="lb t"></i><i class="lb b"></i><div class="bd">${b}</div><div class="cn">${c.num} / ${c.tot}</div>`}
function st_au(s,c){const{e,hi}=c;let b;
if(s.t=='cover')b=`<h1 class="ah">${e(s.sub)}</h1><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="ap">${e(s.ref)}</div><div class="vt">${c.vtx}</div>`;
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div>`;
else b=`<h2>${e(s.main)}</h2>${s.sub?`<div class="tt">${e(s.sub)}</div>`:''}`;
return`<i class="ab a1"></i><i class="ab a2"></i><i class="ab a3"></i><div class="gl"></div><div class="cn">${c.num} / ${c.tot}</div><div class="bd">${b}</div>`}
function st_su(s,c){const{e,hi}=c,hr=`<div class="gd g1"></div><div class="gd g2"></div><div class="gd g3"></div><div class="hr"><span>${e(c.t)}</span><span>${c.num} / ${c.tot}</span><i></i></div>`;
if(s.t=='cover')return hr+`<i class="sq"></i><div class="st"><i></i>${e(s.title)}</div><h1 class="sg">${e(s.sub)}</h1>`;
if(s.t=='verse'){const z=Math.min(200,Math.floor(760/(Math.max(c.sp[1].length,1)*.62)));return hr+`<div class="sv"><div class="bb">${e(c.sp[0])}</div><div class="cv" style="font-size:${z}px">${e(c.sp[1])}</div></div><div class="vc"><div class="vt">${c.vtx}</div></div>`}
if(s.t=='phrase')return hr+`<div class="bd"><div class="vt ph">${hi(s.text)}</div><i class="ul"></i></div>`;
const w=String(s.main||'').split(' '),a=w.shift();return hr+`<i class="sq"></i><div class="se"><h1 class="sg2">${e(a)}</h1><div class="st2">${e(w.join(' '))}</div></div>`}
function st_pp(s,c){const{e,hi}=c,mk='<i class="mk"></i>';let b;
if(s.t=='cover')b=`${mk}<h1 class="pd">${e(s.sub)}</h1><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=`${mk}<div class="rf">${e(s.ref)}</div><div class="vt">${c.vtx}</div>`;
else if(s.t=='phrase')b=`${mk}<div class="vt ph">${hi(s.text)}</div>`;
else{const w=String(s.main||'').split(' '),l=w.pop();b=`${mk}<h2>${e(w.join(' '))} <em>${e(l)}</em></h2>${s.sub?`<div class="tt">${e(s.sub)}</div>`:''}`}
return`<div class="fr"></div><div class="tl">${e(c.t)}</div><div class="cn">${c.num} / ${c.tot}</div><div class="bd">${b}</div>`}
function st_ct(s,c){const{e,hi}=c;let b;
if(s.t=='cover')b=`<h1 class="dd">${e(s.sub)}</h1><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="rp">${e(s.ref)}</div><div class="vt">${c.vtx}</div>`;
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div>`;
else b=`<h2>${e(s.main)}</h2>${s.sub?`<div class="tt">${e(s.sub)}</div>`:''}`;
return`<div class="pill pa">${e(c.t)}</div><div class="pill pb">${c.num} / ${c.tot}</div><div class="bd">${b}</div>`}
function fgfire(){if(window.__fgf)return;window.__fgf=1;const g0=document.createElement('canvas');g0.width=g0.height=800;const gl=g0.getContext('webgl',{premultipliedAlpha:true,alpha:true,preserveDrawingBuffer:true});if(!gl)return;
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}',FS=`precision highp float;uniform vec2 R;uniform float T;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float v=0.,a=.5;mat2 m=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<5;i++){v+=a*n(p);p=m*p;a*=.5;}return v;}
void main(){vec2 uv=gl_FragCoord.xy/R;float t=T;float up=max(uv.y-.26,0.);float hz=.6;float gx=uv.x-.5;
 float I=pow(1.-clamp(up/hz,0.,1.),1.15);float wdt=.34*(1.-.5*clamp(up/hz,0.,1.))+.05;float prof=exp(-pow(gx/wdt,2.)*1.6);
 vec2 q=vec2(uv.x*4.2,up*1.55-t*1.35);float N=fbm(q+vec2(fbm(q*.9+vec2(5.,t*.2))*.9,0.));float N2=fbm(vec2(uv.x*9.,up*3.2-t*2.4));
 float f=I*prof*1.55+(N-.5)*.95+(N2-.5)*.28-.10;f*=smoothstep(.20,.30,uv.y);float a=smoothstep(.30,.50,f);float heat=clamp((f-.30)/.75,0.,1.);
 vec3 c=mix(vec3(.62,.04,.0),vec3(1.,.34,.02),smoothstep(.0,.35,heat));c=mix(c,vec3(1.,.72,.12),smoothstep(.3,.72,heat));c=mix(c,vec3(1.,.93,.62),smoothstep(.82,1.1,heat));
 float sm=fbm(vec2(uv.x*2.6+t*.07,up*1.2-t*.28))*smoothstep(.18,.55,up)*smoothstep(.34,.0,abs(uv.x-.5-up*.18))*smoothstep(.98,.5,uv.y);float sa=clamp(sm*.9,0.,.42);vec3 sc=vec3(.12,.11,.18);
 vec2 g=vec2(uv.x*40.,uv.y*40.-t*8.);vec2 id=floor(g);float sp=step(.988,h(id))*smoothstep(.5,.0,length(fract(g)-.5))*smoothstep(.85,.35,uv.y)*smoothstep(.3,.5,uv.y)*step(abs(uv.x-.5),.26);
 vec3 col=c*a+sc*sa*(1.-a)+vec3(1.,.75,.25)*sp;float al=a+sa*(1.-a)+sp;gl_FragColor=vec4(col,clamp(al,0.,1.));}`;
const sh=(t,s)=>{const o=gl.createShader(t);gl.shaderSource(o,s);gl.compileShader(o);return o},pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,VS));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))return;gl.useProgram(pr);
const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,1,1]),gl.STATIC_DRAW);const al=gl.getAttribLocation(pr,'a');gl.enableVertexAttribArray(al);gl.vertexAttribPointer(al,2,gl.FLOAT,false,0,0);
const uR=gl.getUniformLocation(pr,'R'),uT=gl.getUniformLocation(pr,'T');gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);
const render=t=>{gl.viewport(0,0,800,800);gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT);gl.uniform2f(uR,800,800);gl.uniform1f(uT,t);gl.drawArrays(gl.TRIANGLE_STRIP,0,4)},t0=performance.now();
function loop(){const cs=document.querySelectorAll('canvas.fcv');let live=[],st=[];cs.forEach(c=>{if(c.closest('.tb')){if(!c.dataset.s)st.push(c);return}const pg=c.closest('.pg');if(pg&&!pg.classList.contains('on'))return;const r=c.getBoundingClientRect();if(r.width&&r.bottom>0&&r.top<innerHeight)live.push(c)});
 if(st.length){render(3.2);st.forEach(c=>{c.getContext('2d').drawImage(g0,0,0);c.dataset.s=1;c.parentNode.classList.add('gl')})}
 if(live.length){render((performance.now()-t0)/1000+3);live.forEach(c=>{const x=c.getContext('2d');x.clearRect(0,0,800,800);x.drawImage(g0,0,0);c.parentNode.classList.add('gl')})}
 requestAnimationFrame(loop)}
requestAnimationFrame(loop)}
function fgscene(){const R=i=>{const x=Math.sin(i*127.1+311.7)*43758.5453;return x-Math.floor(x)},f=n=>Math.round(n*10)/10,P=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t];
let ry='',ln='',mh='',gr='',st='',tl='',em='';
for(let i=0;i<46;i++){const a=i/46*6.2832+R(i)*.05,w=(6.2832/46)*(.28+.5*R(i+9));ry+=`<path d="M520 620L${f(520+2800*Math.cos(a))} ${f(620+2800*Math.sin(a))}L${f(520+2800*Math.cos(a+w))} ${f(620+2800*Math.sin(a+w))}Z" fill="${i%4==1?'#0b2c9e':'#d4f8ff'}" opacity="${i%4==1?.22:(.1+.13*R(i+3)).toFixed(2)}"/>`}
for(let i=0;i<130;i++){const a=R(i+50)*6.2832,r0=280+R(i+7)*520,r1=r0+300+R(i+11)*950;ln+=`<path d="M${f(520+r0*Math.cos(a))} ${f(620+r0*Math.sin(a))}L${f(520+r1*Math.cos(a))} ${f(620+r1*Math.sin(a))}" stroke="#eaffff" stroke-opacity="${(.1+.14*R(i)).toFixed(2)}" stroke-width="${(1.4+2*R(i+2)).toFixed(1)}"/>`}
const rg=[[860,760],[1010,690],[1090,725],[1240,610],[1330,665],[1420,600],[1560,690],[1650,640],[1790,700],[1920,668]],ridge=x=>{for(let i=0;i<rg.length-1;i++)if(x>=rg[i][0]&&x<=rg[i+1][0])return rg[i][1]+(rg[i+1][1]-rg[i][1])*(x-rg[i][0])/(rg[i+1][0]-rg[i][0]);return 760};
for(let i=0;i<190;i++){const x=870+R(i)*1040,y=ridge(x)+8+R(i+3)*40;mh+=`<path d="M${f(x)} ${f(y)}l${f(6+R(i+4)*10)} ${f(26+R(i+5)*70)}" stroke="${i%3?'#1a1470':'#e8a0ff'}" stroke-opacity="${i%3?.34:.22}" stroke-width="2.6" fill="none"/>`}
for(let i=0;i<17;i++){const x2=520+(i-8)*250+R(i)*60,w=26+R(i+2)*50;st+=`<path d="M${520+(i-8)*16} 892L${f(x2-w)} 1080L${f(x2+w)} 1080L${520+(i-8)*16+14} 892Z" fill="${i%2?'#ff7a30':'#4f8dff'}" opacity="${(.28+.3*R(i+6)).toFixed(2)}"/>`}
for(let i=0;i<300;i++){const x=R(i+30)*1920,y=905+R(i+31)*170,h=16+R(i+32)*36,l=(R(i+33)-.5)*14;gr+=`<path d="M${f(x)} ${f(y)}q${f(l*.3)} ${f(-h*.5)} ${f(l)} ${f(-h)}" stroke="${['#15136a','#ff8a3a','#8fb2ff','#0f0d52'][i%4]}" stroke-opacity=".6" stroke-width="2.4" fill="none" stroke-linecap="round"/>`}
const L0=[322,520],L1=[430,738],R0=[640,545],R1=[770,712];
for(let k=0;k<10;k++){const t=.07+k*.095,a=P(L0,L1,t),b=P(R0,R1,t),n=Math.round((b[0]-a[0])/30);let d='';for(let j=0;j<n;j++){const o=(k%2)*.5,p0=P(a,b,(j+o)/n),p1=P(a,b,(j+o+1)/n);if(j+o+1>n)break;d+=`M${f(p0[0])} ${f(p0[1])}Q${f((p0[0]+p1[0])/2)} ${f((p0[1]+p1[1])/2+13)} ${f(p1[0])} ${f(p1[1])}`}tl+=`<path d="${d}" stroke="#6f1d17" stroke-width="3.2" fill="none" stroke-linecap="round"/>`}
const TG=[[190,712,200,120,-38,.2,2.8],[765,732,210,125,40,1.1,2.6],[260,645,230,160,-46,.9,2.3],[690,652,240,165,50,1.6,2.9],[350,592,300,200,-36,.4,2.5],[590,592,310,200,36,1.3,2.2],[470,572,350,240,10,.7,2.7],[420,562,250,160,-14,1.9,2.1],[540,560,265,165,16,.1,3],[318,602,185,78,-34,1.5,1.9],[628,598,195,80,36,.6,2.1],[392,566,330,120,-24,1.2,2.4],[505,556,330,125,20,.3,2.6],[455,552,410,150,4,.8,3.2]],
fl=(c,b,h,w,l)=>`M${c-w/2} ${b}C${c-w*.62} ${b-h*.25} ${c-w*.3+l*.25} ${b-h*.55} ${c+l*.7} ${b-h*.78}C${c+l*1.15} ${b-h*.9} ${c+l} ${b-h*.97} ${c+l*1.3} ${b-h}C${c+l*.55+w*.05} ${b-h*.62} ${c+w*.62} ${b-h*.35} ${c+w/2} ${b}Z`;let fg='';
for(const [c,b,h,w,l,dl,du] of TG){fg+=`<g class="ftg" style="transform-origin:${c}px ${b}px;animation-delay:-${dl}s;animation-duration:${du}s"><path d="${fl(c,b,h,w,l)}" fill="url(#fgF1)" stroke="#6e100c" stroke-width="5" stroke-linejoin="round"/><path d="${fl(c+l*.06,b,h*.76,w*.72,l*.75)}" fill="url(#fgF2)"/><path d="${fl(c+l*.1,b,h*.5,w*.46,l*.55)}" fill="url(#fgF3)"/><path d="${fl(c+l*.12,b,h*.26,w*.24,l*.4)}" fill="#fff3b8" opacity=".85"/><path d="M${c+l*.1} ${b-h*.04}C${c+l*.2} ${b-h*.25} ${c+l*.4} ${b-h*.4} ${c+l*.6} ${b-h*.55}" stroke="#e0500f" stroke-opacity=".55" stroke-width="3" fill="none" stroke-linecap="round"/></g>`}
for(let i=0;i<12;i++){em+=`<circle class="sem" cx="${f(300+R(i+70)*420)}" cy="${f(330+R(i+71)*120)}" r="${f(2.5+R(i+72)*3.5)}" fill="#ffd45a" style="animation-delay:-${f(R(i+73)*6)}s;animation-duration:${f(5+R(i+74)*3)}s"/>`}
return`<svg class="scn" viewBox="0 0 1920 1080" aria-hidden="true"><defs><radialGradient id="fgSky" cx="27%" cy="57%" r="88%"><stop offset="0" stop-color="#46e3f5"/><stop offset=".34" stop-color="#17b2ea"/><stop offset=".7" stop-color="#2357d9"/><stop offset="1" stop-color="#34259f"/></radialGradient>
<linearGradient id="fgMt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7a5ee0"/><stop offset="1" stop-color="#2d2a9c"/></linearGradient>
<linearGradient id="fgMid" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#f0652b"/><stop offset=".22" stop-color="#c24c86"/><stop offset=".5" stop-color="#5c50cb"/><stop offset="1" stop-color="#3a68e0"/></linearGradient>
<linearGradient id="fgFld" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a4fd8"/><stop offset="1" stop-color="#17156f"/></linearGradient>
<linearGradient id="fgWin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe27a"/><stop offset="1" stop-color="#ff7a1a"/></linearGradient><linearGradient id="fgRim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb347" stop-opacity=".75"/><stop offset="1" stop-color="#ff7a30" stop-opacity="0"/></linearGradient><linearGradient id="fgF1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ff4a22"/><stop offset="1" stop-color="#c91d12"/></linearGradient><linearGradient id="fgF2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffa21f"/><stop offset="1" stop-color="#ff6418"/></linearGradient><linearGradient id="fgF3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe654"/><stop offset="1" stop-color="#ffb42a"/></linearGradient>
<radialGradient id="fgGl"><stop offset="0" stop-color="#ffb347" stop-opacity=".8"/><stop offset=".5" stop-color="#ff7a30" stop-opacity=".25"/><stop offset="1" stop-color="#ff7a30" stop-opacity="0"/></radialGradient>
<filter id="fgW" x="-15%" y="-20%" width="130%" height="140%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.006 0.014" numOctaves="2" seed="4" result="n"><animate attributeName="baseFrequency" dur="11s" values="0.006 0.014;0.009 0.02;0.005 0.012;0.006 0.014" calcMode="spline" keyTimes="0;.35;.7;1" keySplines=".4 0 .6 1;.4 0 .6 1;.4 0 .6 1" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" in2="n" scale="9" xChannelSelector="R" yChannelSelector="G" result="d"/><feGaussianBlur in="d" stdDeviation=".7"/></filter></defs>
<rect width="1920" height="1080" fill="url(#fgSky)"/><g class="rys">${ry}${ln}</g>
<path d="M860 760L1010 690L1090 725L1240 610L1330 665L1420 600L1560 690L1650 640L1790 700L1920 668V1080H860Z" fill="url(#fgMt)" stroke="#170f66" stroke-width="4" stroke-linejoin="round"/>${mh}
<path d="M0 770C80 720 160 740 240 772C300 790 330 800 360 802L0 830Z" fill="#e8662a" stroke="#2a1366" stroke-width="3" stroke-opacity=".5"/><path d="M0 800C150 742 330 792 520 802S860 772 1100 802S1600 764 1920 792V1080H0Z" fill="url(#fgMid)" stroke="#2a1366" stroke-width="3" stroke-opacity=".6"/>
<path d="M0 880C300 850 700 868 1100 850S1700 860 1920 840V1080H0Z" fill="url(#fgFld)"/><g class="rfl">${st}</g>${gr}
<g transform="translate(440 905) scale(1.14) translate(-480 -900)"><ellipse class="gwl" cx="480" cy="520" rx="470" ry="360" fill="url(#fgGl)"/>
<ellipse cx="480" cy="900" rx="300" ry="22" fill="#0b0a3a" opacity=".45"/>
<g class="flm" filter="url(#fgW)">${fg}</g>
</g></svg><canvas class="fcv" width="800" height="800"></canvas><svg class="scn" viewBox="0 0 1920 1080" aria-hidden="true"><g transform="translate(440 905) scale(1.14) translate(-480 -900)"><path d="M215 722L215 892L430 908L430 735Z" fill="#f2e0ba" stroke="#3a1f1a" stroke-width="5" stroke-linejoin="round"/><path d="M430 735L430 908L735 874L735 704Z" fill="#e3c894" stroke="#3a1f1a" stroke-width="5" stroke-linejoin="round"/>
<path d="M232 740l190 14M232 770l190 14M232 800l190 14M232 830l190 14M232 860l190 14M448 748l270-26M448 776l270-26M448 804l270-26M448 832l270-26M448 860l270-26" stroke="#8a6a45" stroke-opacity=".32" stroke-width="2.4"/>
<path d="M215 722L322 520L430 735Z" fill="#f2e0ba" stroke="#3a1f1a" stroke-width="5" stroke-linejoin="round"/><rect x="306" y="606" width="34" height="52" fill="url(#fgWin)" stroke="#3a1f1a" stroke-width="4"/>
<rect x="540" y="455" width="56" height="96" fill="#d7a77e" stroke="#3a1f1a" stroke-width="4"/><path d="M542 482h52M542 508h52M542 534h52M560 455v27M578 482v26M560 508v26" stroke="#7a4a35" stroke-width="2.4"/><rect x="532" y="444" width="72" height="16" fill="#b9382c" stroke="#3a1f1a" stroke-width="4"/>
<path d="M322 520L640 545L770 712L430 738Z" fill="#cc4a3c" stroke="#3a1f1a" stroke-width="5" stroke-linejoin="round"/>${tl}
<path d="M322 520L640 545L770 712L430 738Z" fill="url(#fgRim)" opacity=".55"/><path d="M322 520L640 545" stroke="#ffb347" stroke-width="7" stroke-linecap="round"/><path d="M196 726L322 508L452 744M322 508L322 520" stroke="#8a2a22" stroke-width="13" fill="none" stroke-linejoin="round" stroke-linecap="round"/>
<rect x="268" y="778" width="76" height="68" fill="url(#fgWin)" stroke="#3a1f1a" stroke-width="5"/><path d="M306 778V846M268 812H344" stroke="#e9d3a4" stroke-width="5"/>
<rect x="508" y="790" width="66" height="104" fill="#8b4a2c" stroke="#3a1f1a" stroke-width="5"/><path d="M541 790V894M520 800V884M562 800V884" stroke="#5a2f1c" stroke-width="3"/><circle cx="562" cy="846" r="4.5" fill="#f2e0ba"/>
<rect x="636" y="778" width="70" height="66" fill="url(#fgWin)" stroke="#3a1f1a" stroke-width="5"/><path d="M671 778V844M636 811H706" stroke="#e9d3a4" stroke-width="5"/>
${em}</g>
<path d="M40 1080C36 1010 44 950 76 905M76 905C60 940 40 950 20 945M76 905C86 935 108 940 128 930" stroke="#0e0c4a" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M1860 1080C1866 1000 1856 950 1826 905M1826 905C1842 938 1866 944 1890 934" stroke="#0e0c4a" stroke-width="7" fill="none" stroke-linecap="round"/>
</svg>`}
function st_fg(s,c){const{e,hi}=c;let b;
if(s.t=='cover')b=`<h1 class="fh">${e(s.sub)}</h1><div class="ft2">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="vt">${c.vtx}<span class="rf">${e(s.ref)}</span></div>`;
else if(s.t=='phrase')b=`<div class="vt ph">${hi(s.text)}</div>`;
else b=`<h2 class="fh">${e(s.main)}</h2>${s.sub?`<div class="ft2">${e(s.sub)}</div>`:''}`;
return`${fgscene()}<div class="fv"></div><div class="fx">${b}</div><div class="cn">${c.num} / ${c.tot}</div>`}
function st_cc(s,c){const{e,hi}=c,N=Math.max(1,+c.tot),gap=Math.min(22,Math.floor(560/N)),rl=Array.from({length:N},(_,i)=>`<i${i==c.u?' class="on"':''} style="margin-top:${i?gap:0}px"></i>`).join(''),
ac=t=>{t=String(t||'');let i=t.lastIndexOf(' ');if(i<0)i=t.indexOf('-');return i<0?e(t):e(t.slice(0,i+1))+'<em>'+e(t.slice(i+1))+'</em>'};let b;
if(s.t=='cover')b=`<h1>${ac(s.sub)}</h1><div class="sp">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="cd${c.th.cd=='hl'?' hl':''}"><div class="cb">${e(s.ref)}</div><div class="vt">${c.vtx}</div></div>`;
else if(s.t=='phrase')b=`<div class="cd"><div class="vt ph">${/\*\*/.test(s.text)?hi(s.text):ac(s.text)}</div></div>`;
else b=`<h2>${ac(s.main)}</h2>${s.sub?`<div class="sp">${e(s.sub)}</div>`:''}`;
return`<div class="rl">${rl}</div><div class="tl">${e(c.t)}</div><div class="bd">${b}</div><div class="cn">${c.num} / ${c.tot}</div>`}
function st_se(s,c){const{e,hi}=c;let b;
if(s.t=='cover')b=`<i class="or"></i><h1 class="sd">${e(s.sub)}</h1><div class="tt">${e(s.title)}</div>`;
else if(s.t=='verse')b=`<div class="qm">“</div><div class="vt">${c.vtx}</div><div class="rf">${e(s.ref)}</div>`;
else if(s.t=='phrase')b=`<i class="or"></i><div class="vt ph">${hi(s.text)}</div><i class="or b"></i>`;
else b=`<h2>${e(s.main)}</h2><i class="or b"></i>${s.sub?`<div class="tt">${e(s.sub)}</div>`:''}`;
return`<div class="fr"></div><div class="bd">${b}</div><div class="cn">${c.num} / ${c.tot}</div>`}
function st_bc(s,c){const{e,hi,F}=c;const cn=`<div class="cn">${c.num} / ${c.tot}</div>`;
if(s.t=='cover')return`<div class="pn c"><i class="sh" style="width:640px;height:640px;left:-230px;bottom:-230px"></i>${F?'<i class="rn" style="width:230px;height:230px;left:380px;top:110px"></i>':''}</div>${cn}<div class="bd" style="left:790px;right:80px"><h1 class="bg1">${e(s.sub)}</h1><div class="tt">${e(s.title)}</div></div>`;
if(s.t=='verse'){const cv=c.sp[1],z=Math.min(150,Math.floor(680/Math.max(cv.length,1)));return`<div class="pn v"><i class="sh" style="width:420px;height:420px;left:-150px;top:-150px"></i><div class="tx"><div class="bb">${e(c.sp[0])}</div><div class="cv" style="font-size:${z}px">${e(cv)}</div></div></div>${cn}<div class="vc"><div class="vt">${c.vtx}</div></div>`}
if(s.t=='phrase')return`<i class="sh" style="width:760px;height:760px;right:-240px;bottom:-320px"></i>${cn}<div class="bd" style="left:var(--m);right:80px"><div class="vt ph">${hi(s.text)}</div></div>`;
return`<i class="sh" style="width:900px;height:900px;right:-260px;top:140px"></i>${F?'<i class="rn" style="width:420px;height:420px;right:360px;top:60px"></i>':''}${cn}<div class="bd" style="left:var(--m);right:80px"><h2>${e(s.main)}</h2>${s.sub?`<div class="tt">${e(s.sub)}</div>`:''}</div>`}
function fit(v){const ph=v.classList.contains('ph'),sl=!ph&&v.closest('[style*="--vs"]');v.style.fontSize='';let f=parseFloat(getComputedStyle(v).fontSize);const poe=()=>sl?sl.style.setProperty('--vs',f+'px'):v.style.fontSize=f+'px';if(!sl)poe();
  const ov=()=>v.scrollHeight>v.clientHeight+f*.3||ph&&v.scrollWidth>v.clientWidth+2;while(ov()&&f>20){f-=2;poe()}}
const esc=x=>String(x||'').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
