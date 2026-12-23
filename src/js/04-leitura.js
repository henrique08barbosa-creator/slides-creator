/* ---- Leitura do estudo: separa versículos, pontos e o resto ---- */
const limpaPontas=s=>s.replace(/^[\s“”"«»‘’'*_>(\[–—:;,.•·-]+|[\s“”"«»‘’'*_)\]–—:;,(\[-]+$/g,'').replace(/\s+/g,' ');
const RX_ROT=/^(?:introdu[cç][aã]o|conclus[aã]o|desenvolvimento|aplica[cç][aã]o(?: pr[aá]tica)?|ora[cç][aã]o(?: final| inicial)?|quebra[- ]gelo|perguntas?.*|louvor|avisos?|oferta|texto(?:s)?(?: (?:base|b[ií]blicos?|principal|chave|[aá]ureo))?|vers[ií]culos?(?: (?:base|chave|principal|para memorizar))?|leitura(?: b[ií]blica)?|refer[eê]ncias?|objetivo|reflex[aã]o|desafio(?: da semana)?|compartilhamento|esbo[cç]o|estudo(?: (?:de|da|para) (?:c[eé]lula|semana))?|palavra(?: (?:da|de) c[eé]lula)?|roteiro.*|c[eé]lula|discipulado|data.*|pregador.*|dura[cç][aã]o.*|t[oó]picos?|pontos?|ilustra[cç][aã]o|contexto(?: hist[oó]rico)?|resumo)\s*:?\s*$/i;
const RX_MARCA=/^\s*(?:#{1,6}\s+|(?:ponto|t[oó]pico|parte|passo|li[cç][aã]o)\s+\d{1,2}\s*[:.)–—-]?\s*|\d{1,2}\s*(?:[.)ºª]|[–—-]\s)\s*|(?:X|IX|IV|V?I{1,3}|V)\s*[.)–—-]\s*|[a-eA-E]\)\s*)/;
const semMarca=s=>{let a;s=s.replace(/^\s*[\p{Extended_Pictographic}\uFE0F\u200D•●▪►➤✓–—*-]+\s+/u,'').replace(/^\*\*/,'');do{a=s;s=s.replace(RX_MARCA,'')}while(a!=s);return limpaPontas(s.replace(/\*\*|__/g,'').replace(/[\p{Extended_Pictographic}\uFE0F]/gu,'').trim())};
const RX_EMOJI=/^\s*(?![\d#*])\p{Extended_Pictographic}/u,ehTopico=l=>l.length<70&&(RX_MARCA.test(l)||RX_EMOJI.test(l)||/^\*\*[^*]+\*\*:?$/.test(l)||caixaAlta(l));
const caixaAlta=s=>{const z=s.replace(/[^A-Za-zÀ-ú]/g,'');return z.length>3&&z==z.toUpperCase()};

function tituloDe(L){const t0=l=>limpaPontas(l.replace(/^#+\s*/,'').replace(/[*_]/g,'').replace(/^\s*(?:palavra|estudo|mensagem|tema|t[ií]tulo|c[eé]lula|prega[cç][aã]o)\s*[:–-]\s*/i,'').replace(/[\p{Extended_Pictographic}\uFE0F]/gu,''));
  let i=L.findIndex(l=>/^[\s#*_]*(?:t[ií]tulo|tema)\s*(?:da \w+)?[\s*_]*[:–-][\s*_]*\S/i.test(l));if(i>=0)return{i,t:limpaPontas(L[i].replace(/^.*?(?:t[ií]tulo|tema)\s*(?:da \w+)?[\s*_]*[:–-]/i,'').replace(/[*_]/g,''))};
  const c=L.map((l,k)=>({l,k,t:t0(l)})).filter(x=>x.l).slice(0,6).filter(x=>x.t&&x.t.length<=90&&!RX_ROT.test(x.t)&&!refs(x.l).length&&!/^[“"«]/.test(x.l)&&!/^\d{1,2}[/.]\d{1,2}/.test(x.l));
  const p=c.find(x=>/^#+\s/.test(x.l))||c.find(x=>caixaAlta(x.l)&&!RX_MARCA.test(x.l))||c.find(x=>x.k==L.findIndex(l=>l&&!RX_ROT.test(t0(l))));return p?{i:p.k,t:p.t}:{i:-1,t:''}}

// Tira os números dos versículos do meio do texto; se achar os números, devolve também o texto de cada um.
function semNumeros(x,vs){x=x.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g,m=>' '+[...m].map(c=>'⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c)).join('')+' ');const cortes=[];let pos=0;
  vs.forEach(([,n],i)=>{const m=new RegExp('(^|[\\s“"(])(?:v\\.?\\s*)?'+n+'(?:\\s*[.)–—-]\\s*|\\s+|(?=[A-Za-zÀ-ú“"]))(?=[^\\d\\s:])','g');m.lastIndex=pos;const r=m.exec(x);if(r&&(i||r.index<4)){cortes.push({i,s:r.index,e:r.index+r[0].length});pos=r.index+r[0].length}});
  if(!cortes.length)return{t:limpaTexto(x)};const p=[];if(cortes[0].s>3)p.push({i:0,t:x.slice(0,cortes[0].s)});cortes.forEach((c,k)=>p.push({i:c.i,t:x.slice(c.e,cortes[k+1]?.s)}));p.forEach(y=>y.t=limpaTexto(y.t));
  return{t:p.map(y=>y.t).join(' '),partes:p.length==vs.length&&p.every((y,k)=>y.i==k)?p.map(y=>y.t):null}}
const limpaTexto=s=>s.replace(/\*\*|__/g,'').replace(/^[\s“”"«»*_>(\[–—:-]+|[\s“”"«»*_)\]–—:;,(\[-]+$/g,'').replace(/\s+/g,' ').trim();

function trechos(L,RF){ // quebra cada linha em frases; citações entre aspas ficam marcadas
  const U=[];L.forEach((l,i)=>{let m=l;[...RF[i]].forEach(r=>{m=m.slice(0,r.s)+'\u0001'.repeat(Math.max(0,r.e-r.s))+m.slice(r.e)});
    let asp=0,ini=0;const poe=e=>{const t=m.slice(ini,e);if(/[A-Za-zÀ-ú]{2}/.test(t.replace(/\u0001/g,'')))U.push({i,s:ini,e,t,q:asp,k:U.length});ini=e};
    for(let k=0;k<m.length;k++){const c=m[k];if(c=='\u0001'){if(m[k-1]!='\u0001')poe(k);ini=k+1}
      else if(/[“”"«»]/.test(c)){if(c=='"'){poe(k);asp=asp?0:1}else if(/[“«]/.test(c)){poe(k);asp=1}else{poe(k);asp=0}ini=k+1}
      else if(/[.!?;:]/.test(c)&&/\s/.test(m[k+1]||''))poe(k+1);
      else if(/[–—]/.test(c)&&/\s/.test(m[k-1]||''))poe(k)}
    poe(m.length)});return U}

function parse(t){const L=t.normalize('NFC').replace(/\r/g,'').replace(/[\u00a0\u2007\u202f]/g,' ').split('\n').map(s=>s.trim()),ti=tituloDe(L),RF=L.map(refs);
  if(!indice())return{title:ti.t,verses:[],points:[],items:[]};
  // "v. 16" / "versículo 5": usa o último livro e capítulo citados
  let ctx=null;L.forEach((l,i)=>{const f=fold(l),R=[...RF[i]];for(const m of f.matchAll(/(?<![a-z0-9])(?:versiculos?|vers\.|vv?\.)\s*(\d{1,3})(?!\d)/g)){if(R.some(r=>m.index<r.e&&m.index+m[0].length>r.s))continue;
      const ant=[...R].filter(r=>r.e<=m.index&&!r.ctx).pop()||ctx;if(!ant)continue;const c=ant.vs[0][0],v=+m[1];if(!vtext(ant.b,c,v))continue;const r=lista(f,m.index+m[0].length,ant.b,c,v);RF[i].push({...r.out[0],s:m.index,e:r.pos,ctx:1})}
    RF[i].sort((a,b)=>a.s-b.s);const u=R.filter(r=>!r.inv).pop();if(u)ctx=u});
  const U=trechos(L,RF),itens=[],usado=new Set(),junta=(a,z)=>{let s='';for(let i=U[a].i;i<=U[z].i;i++){const l=L[i],p=i==U[a].i?U[a].s:0,q=i==U[z].i?U[z].e:l.length;let y=l.slice(p,q);[...RF[i]].reverse().forEach(r=>{if(r.s>=p&&r.e<=q)y=y.slice(0,r.s-p)+' '+y.slice(r.e-p)});s+=' '+y}return s};
  RF.forEach((rs,i)=>rs.forEach(r=>itens.push({r,i,p:i*1e4+r.s,bts:r.vs.map(([c,v])=>vtext(r.b,c,v)),c:[]})));
  // para cada referência, procura por perto o trecho do estudo que é mesmo o versículo
  itens.forEach(it=>{const{r,i}=it;if(r.inv)return;const B=toksDe(r.b,r.vs),nb=B.reduce((n,x)=>n+x.length,0)/B.length,soRef=limpaPontas(L[i].slice(0,r.s)+L[i].slice(r.e)).length<25;
    const jan=U.filter(u=>u.i>=i-3&&u.i<=i+2+Math.min(40,r.vs.length*2)&&(i!=ti.i&&u.i!=ti.i||u.i==i));
    for(let a=0;a<jan.length;a++){let A=[];for(let z=a;z<jan.length&&A.length<=nb*1.9+4;z++){if(jan[z].k!=jan[a].k+z-a||jan[z].i-jan[Math.max(a,z-1)].i>2||z>a&&jan[z].i!=jan[z-1].i&&(ehTopico(L[jan[z-1].i])||ehTopico(L[jan[z].i])))break;
        if(z>a&&RF.slice(jan[z-1].i,jan[z].i+1).some((R,d)=>R.some(x=>!x.ctx&&x.b*1e6+x.vs[0][0]*1e3+x.vs[0][1]!=r.b*1e6+r.vs[0][0]*1e3+r.vs[0][1]&&(jan[z-1].i+d)*1e4+x.s>=jan[z-1].i*1e4+jan[z-1].e&&(jan[z-1].i+d)*1e4+x.e<=jan[z].i*1e4+jan[z].s)))break;
        A=A.concat(toks(jan[z].t));const razao=A.length/nb;if(A.length<4||(razao<.25&&!r.cap))continue;const q=comparaT(A,B);const asp=jan.slice(a,z+1).every(u=>u.q),
          // citação entre aspas encostada na referência: vale mesmo em outra tradução
          cola=asp&&!r.ctx&&!r.cap&&!U[jan[a].k-1]?.q&&!U[jan[z].k+1]?.q&&(jan[z].i==i&&r.s>=jan[z].e&&r.s-jan[z].e<5||jan[a].i==i&&jan[a].s>=r.e&&jan[a].s-r.e<60&&!RF[i].some(x=>x.s>=r.e&&x.s<jan[a].s)||jan[a].i==i+1&&L[i].length-r.e<12);
        if(r.cap?q.cont<.7:q.f1<(cola&&!(jan[a].i==i&&jan[a].s-r.e>14)?.1:.25))continue;
        const d=jan[a].i>i||jan[a].i==i&&jan[a].s>=r.e?jan[a].i-i:i-jan[z].i+.5,num=/^\s*(?:v\.?\s*)?(?:\d{1,3}|[¹²³⁴-⁹]+)[\s.)-]*[A-Za-zÀ-ú“"]/.test(jan[a].t);
        const n=(r.cap?q.cont:q.f1)+(cola?.2:asp?.08:0)-.02*Math.abs(d);it.c.push({n,f1:q.f1,cont:q.cont,a:jan[a].k,z:jan[z].k,forte:asp||num||soRef&&d==1||jan[a].i==i&&jan[a].s>=r.e&&jan[a].s-r.e<4,razao,A,cola})}}
    it.c.sort((x,y)=>y.n-x.n);it.B=B});
  itens.flatMap(it=>it.c.slice(0,12).map(c=>({it,c}))).sort((x,y)=>y.c.n-x.c.n).forEach(({it,c})=>{if(it.ok)return;for(let k=c.a;k<=c.z;k++)if(usado.has(k))return;
    const boa=it.r.cap?c.cont>=.75&&seguidasT(c.A,it.B)>=5:c.f1>=.62||c.f1>=.3&&c.forte&&seguidasT(c.A,it.B)>=2&&c.razao>.5||c.f1>=.45&&seguidasT(c.A,it.B)>=4||c.cola&&c.razao>.5||c.cont>=.7&&c.A.length>=5&&seguidasT(c.A,it.B)>=4;if(!boa)return;it.ok=c;for(let k=c.a;k<=c.z;k++)usado.add(k)});
  // versículos colados sem referência
  const livres=[];for(let k=0;k<U.length;k++){if(usado.has(k)||U[k].i==ti.i)continue;let z=k;while(z+1<U.length&&!usado.has(z+1)&&U[z+1].i==U[k].i&&U[z+1].q==U[k].q&&U[z+1].s-U[z].e<2&&z-k<11)z++;livres.push([k,z])
    ;k=z}
  const tenta=(a,z)=>{const x=limpaTexto(junta(a,z)).replace(/^\d{1,3}\s+/,''),h=achaTexto(x);if(!h)return null;const q=U[a].q&&U[z].q;h.certo=!!h.certoF||h.n>=6&&h.cont>=.8&&h.seg>=5&&h.pesoT>14||h.n==5&&h.cont>=.97&&h.seg>=5&&h.pesoT>16;h.talvez=!h.certo&&h.n>=8&&h.seg>=3&&(q?h.cont>=.58&&h.f1>=.42:h.cont>=.6&&h.f1>=.5);h.solto=!q;h.a=a;h.z=z;h.x=x;return h.certo||h.talvez?h:null};
  livres.forEach(([k,z])=>{const h=tenta(k,z),pega=h=>{for(let j=h.a;j<=h.z;j++)usado.add(j);const u=U[h.a],ant=itens[itens.length-1];
      const ja=itens.find(it=>it.r.b==h.b&&it.r.vs.some(v=>h.vs.some(w=>w[0]==v[0]&&w[1]==v[1]))&&!it.r.inv);if(ja&&(ja.ok||ja.idt))return;
      if(ant&&ant.idt&&ant.r.b==h.b&&u.i-ant.fim<=2&&ant.r.vs[0][0]==h.vs[0][0]&&ant.r.vs[ant.r.vs.length-1][1]+1==h.vs[0][1]){ant.r.vs.push(...h.vs);ant.bts=ant.r.vs.map(([c,v])=>vtext(h.b,c,v));ant.idt.x+=' '+h.x;ant.fim=U[h.z].i;return}
      if(ja&&!ja.r.cap&&h.f1<.62&&ja.r.vs.length>=h.vs.length)return;
      itens.push({r:{b:h.b,vs:h.vs,s:u.s,e:u.e},i:u.i,p:u.i*1e4+u.s,bts:h.vs.map(([c,v])=>vtext(h.b,c,v)),c:[],idt:h,fim:U[h.z].i})};
    if(h)return pega(h);if(z>k)for(let a=k;a<=z;a++){for(let y=Math.min(z,a+3);y>=a;y--){const g=tenta(a,y);if(g){pega(g);a=y;break}}}});
  // monta os versículos na ordem do estudo, sem repetir
  const V=[];itens.sort((a,b)=>a.p-b.p).forEach(it=>{const{r}=it,acf=arruma(it.bts.join(' '));let vs=r.vs,partes=null,text='',warn='',off=0,nota='',alt='';
    if(r.inv){V.push({t:'verse',ref:rotulo(r.b,vs),text:'',warn:'inv',off:1,p:it.p,b:r.b,vs});return}
    const src=it.ok?junta(it.ok.a,it.ok.z):it.idt?it.idt.x:'';
    if(it.ok&&r.cap){const h=achaTexto(src);if(h&&h.b==r.b&&h.vs[0][0]==vs[0][0])vs=h.vs}
    const base=arruma(vs.map(([c,v])=>vtext(r.b,c,v)).join(' '));
    if(src){const s=semNumeros(src,vs);text=s.t;partes=s.partes;
      if(it.idt){nota='idt';if(it.idt.talvez){warn='idt';if(it.idt.solto)off=1}}
      else if(it.ok.f1<.5)nota='trad';if(!warn&&palavras(text).length<palavras(base).length*.5)nota='parcial'}
    else if(!r.cap&&(partes=meuTexto(r.b,vs))){text=partes.t;partes=partes.p;nota='meu'}
    else{text=base;warn='acf';const c=it.c[0];if(c&&!r.cap)alt=limpaTexto(junta(c.a,c.z));
      if(r.cap){off=1;nota='cap'}else if(r.ctx){off=1;nota='cit'}else if(vs.length>12){off=1;nota='longa'}
      else if(RF[it.i].length>=3&&L[it.i].length>60){off=1;nota='cit'}}
    const ref=rotulo(r.b,vs),mesmo=V.find(o=>o.ref==ref),chave=vs.map(x=>x.join(':'));
    if(mesmo){if(mesmo.warn=='acf'&&src&&warn!='acf')Object.assign(mesmo,{text,warn,off:0,nota,alt,partes});else if(!off&&!src)mesmo.off=0;return}
    if(!src&&!off&&V.some(o=>o.b==r.b&&!o.off&&chave.every(k=>o.vs.some(x=>x.join(':')==k)))){off=1;nota='dentro'}
    V.push({t:'verse',ref,text,warn,off,nota,alt,acf:base,partes,p:it.p,b:r.b,vs})});
  const pontos=acharPontos(L,RF,U,usado,ti);
  return{title:ti.t,verses:V,points:pontos,items:[...V,...pontos].sort((a,b)=>a.p-b.p)}}

const FORTE=/\b(?:deus|jesus|cristo|senhor|esp[ií]rito|f[eé]|gra[cç]a|amor|cruz|reino|igreja|ora[cç][aã]o|perd[aã]o|salva[cç][aã]o|prop[oó]sito|esperan[cç]a|vida|cora[cç][aã]o|santidade|obedi[eê]ncia|vit[oó]ria|promessas?)\b/gi;
function acharPontos(L,RF,U,usado,ti){const P=[],visto=new Set([fold(ti.t)]),TT=new Set(toks(ti.t).filter(w=>w.length>3));let sec=0;
  const poe=x=>{const k=fold(x.text).replace(/[^a-z]/g,'');if(visto.has(k)||!k)return;visto.add(k);P.push({t:'phrase',...x})};visto.add(fold(ti.t).replace(/[^a-z]/g,''));
  L.forEach((l,i)=>{if(!l||i==ti.i)return;const us=U.filter(u=>u.i==i);if(!us.length||us.every(u=>usado.has(u.k)))return;
    let sr=l;[...RF[i]].reverse().forEach(r=>{sr=sr.slice(0,r.s)+sr.slice(r.e)});sr=sr.replace(/\(\s*[;,]?\s*\)/g,'').trim();
    const x=semMarca(sr),n=palavras(x).length;if(RX_ROT.test(x)||RX_ROT.test(l)){sec=i;return}
    const marca=RX_MARCA.test(l)||RX_EMOJI.test(l),neg=/^\s*(?:[-•*]\s*)?\*\*[^*]+\*\*\s*:?$/.test(l),alta=caixaAlta(x);
    if((marca||neg||alta)&&n>=1&&x.length<=95&&!us.some(u=>usado.has(u.k))&&!/\?$/.test(x)){sec=i;poe({text:x.replace(/\.$/,''),kind:'topico',off:0,nota:1,p:i*1e4,sec});return}
    // "1. Tópico: explicação" → só o tópico
    const m=marca&&semMarca(sr).match(/^([^:.!?–—]{4,70})\s*[:.–—]\s/);if(m){sec=i;poe({text:limpaPontas(m[1]),kind:'topico',off:0,nota:1,p:i*1e4,sec})}
    us.forEach(u=>{if(usado.has(u.k)||/\u0001/.test(u.t)&&palavras(u.t).length<5)return;const s=limpaPontas(u.t.replace(/\u0001/g,'').replace(/\*\*|__/g,'')),w=palavras(s).length;if(m&&s.startsWith(limpaPontas(m[1])))return;
      if(w<4||w>24||s.length>150||/[?:]$/.test(u.t.trim())||/^(?:e|mas|ent[aã]o|por isso|assim|porque|pois|ou|quando|depois|a[ií]|ele|ela|isso|vamos|pe[cç]a|pergunte|leia|leiam|hoje|agora|nesse|neste|nessa|nesta)\b/i.test(s)||/^[a-zà-ú]/.test(s))return;
      let n=0;n+=u.q?2:0;n+=us.length==1?1.2:0;n+=/!$/.test(u.t.trim())?.8:0;n+=Math.min(1.6,(s.match(FORTE)||[]).length*.8);n+=Math.min(1.5,toks(s).filter(w=>TT.has(w)).length*.5);n+=/\bn[aã]o\b.*\b(?:mas|[eé]|sim)\b|\bquem\b|\bsempre\b|\bnunca\b/i.test(s)?.9:0;n+=l.includes('**'+s)?2:0;n-=w>16?.8:0;n-=/\b(?:eu|voc[eê]s|a gente|minha|meu)\b/i.test(s)?.6:0;n-=/\d/.test(s)?.5:0;
      if(n>=1.5)poe({text:s.replace(/[.;,]$/,''),kind:'frase',off:1,nota:n,p:i*1e4+u.s,sec})})});
  // por seção, já marca só a melhor frase quando não há tópicos; o resto fica como sugestão
  const fr=P.filter(x=>x.kind=='frase').sort((a,b)=>b.nota-a.nota),tp=P.length-fr.length,cota=Math.max(1,5-tp),S=new Set();let q=0;fr.forEach(x=>{if(q<cota&&x.nota>=2&&!S.has(x.sec)){x.off=0;S.add(x.sec);q++}});
  const fica=new Set(fr.slice(0,14));return P.filter(x=>x.kind=='topico'||fica.has(x))}

// Divide passagens longas em mais de um slide, sempre em fim de versículo ou de frase.
const MAXC=400;
const versosDe=s=>s.partes||(s.b!=null&&s.vs&&s.text==s.acf?s.vs.map(([c,v])=>vtext(s.b,c,v)):null);
const parteDe=(s,ps,ks)=>({...s,vs:ks.map(k=>s.vs[k]),ref:rotulo(s.b,ks.map(k=>s.vs[k])),text:arruma(ks.map(k=>ps[k]).join(' ')),acf:arruma(ks.map(k=>vtext(s.b,...s.vs[k])).join(' ')),partes:ks.map(k=>ps[k]),alt:''});
const frasesDe=t=>t.match(/[^.!?;:]+[.!?;:]+["”]?\s*|[^.!?;:]+$/g)||[t];
function dividir(s){if(s.t!='verse'||(s.text||'').length<=MAXC*1.15)return[s];const ps=versosDe(s),out=[];
  if(ps&&ps.length>1){let g=[],n=0;ps.forEach((x,k)=>{if(g.length&&n+x.length>MAXC){out.push(parteDe(s,ps,g));g=[];n=0}g.push(k);n+=x.length});out.push(parteDe(s,ps,g));return out}
  const alvo=s.text.length/Math.ceil(s.text.length/MAXC);let a='';frasesDe(s.text).forEach(x=>{if(a&&a.length+x.length/2>alvo){out.push(a);a=''}a+=x});if(a)out.push(a);
  return out.length<2?[s]:out.map(x=>({...s,text:x.trim(),alt:'',acf:'',partes:null}))}
// Corta um slide em dois, no ponto mais perto do meio.
function dividirEmDois(s){const t=s.text||'',ps=s.t=='verse'&&versosDe(s),v=ps&&ps.length>1;let p=v?ps:frasesDe(t);if(p.length<2)p=t.match(/[^,]+,\s*|[^,]+$/g)||[];if(p.length<2)p=t.match(/\S+\s*/g)||[];if(p.length<2)return[s];
  const tot=p.join('').length;let n=0,k=1,m=1e9;p.slice(0,-1).forEach((x,i)=>{n+=x.length;const d=Math.abs(n-tot/2);if(d<m){m=d;k=i+1}});const I=p.map((_,i)=>i);
  if(v)return[parteDe(s,ps,I.slice(0,k)),parteDe(s,ps,I.slice(k))];return[p.slice(0,k),p.slice(k)].map(x=>({...s,text:x.join('').trim(),alt:'',acf:'',partes:null}))}
// Dois slides vizinhos são pedaços da mesma passagem?
function emendam(a,b){if(!a||!b||a.t!=b.t)return false;if(a.t=='phrase')return!!a.gr&&a.gr==b.gr;if(a.t!='verse'||a.b==null||a.b!=b.b||!a.vs||!b.vs)return false;
  if(a.ref==b.ref)return a.text!=b.text;const[c,v]=a.vs[a.vs.length-1],[d,w]=b.vs[0];return c==d&&w==v+1||d==c+1&&w==1&&!vtext(a.b,c,v+1)}
function juntar(L){if(L[0].t=='phrase'){const{gr,...s}=L[0];return{...s,text:L.map(x=>x.text).join(' ')}}
  const vs=[],k=new Set();L.forEach(s=>s.vs.forEach(v=>{if(!k.has(v.join())){k.add(v.join());vs.push(v)}}));const ps=L.map(versosDe),um=L.every(s=>s.ref==L[0].ref);
  const{fs,...s}=L[0];return{...s,vs,ref:rotulo(s.b,vs),text:arruma(L.map(x=>x.text).join(' ')),acf:arruma(vs.map(([c,v])=>vtext(s.b,c,v)).join(' ')),alt:'',partes:!um&&ps.every(Boolean)?ps.flat():null,warn:L.some(x=>x.warn=='acf')?'acf':''}}

// Limpa um versículo copiado da internet: tira link, referência, sigla da tradução e números.
function limpaColado(t,b,vs){t=t.replace(/https?:\/\/\S+/g,' ').replace(/\r?\n/g,' ');[...refs(t)].reverse().forEach(r=>t=t.slice(0,r.s)+' '+t.slice(r.e));t=t.replace(/[(\[]?\b(?:NVI(?:-PT)?|NAA|NVT|NTLH|ARA|ARC|ACF|A21|KJA|BLT)\b[)\]]?/g,' ').replace(/\(\s*\)/g,' ');return vs?semNumeros(t.trim(),vs).t:limpaTexto(t)}
