/* ---- Bíblia: livros, referências e busca por texto ---- */
// Três traduções de licença livre: todas ajudam a reconhecer; a escolhida preenche o slide.
const TRADS=[['bpm','Bíblia Portuguesa Mundial','português atual, parecida com a NVI'],['nbv','Nova Bíblia Viva','linguagem bem simples'],['liv','Bíblia Livre','estilo Almeida']];
let BIBS=null,BIB=null,trad='bpm';try{trad=localStorage.getItem('gsc-trad')||trad}catch(e){}
function usaBiblias(o){BIBS=o;BIB=o[trad]||o.bpm;IDX=null}
function trocaTrad(k){trad=k;BIB=BIBS?.[k]||BIB;try{localStorage.setItem('gsc-trad',k)}catch(e){}}
const abreBib=async z=>new Response(new Blob([Uint8Array.from(atob(z),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('gzip'))).json();
const BIBP=(async()=>{try{const k=Object.keys(BIBZ),v=await Promise.all(k.map(x=>abreBib(BIBZ[x])));usaBiblias(Object.fromEntries(k.map((x,i)=>[x,v[i]])))}catch(e){}})();

// nome | nomes por extenso | abreviações (sem acento). '#' = livro numerado (1, 2 ou 3).
const LIVROS=`Gênesis|genesis|gn,gen
Êxodo|exodo|ex,exo
Levítico|levitico|lv,lev
Números|numeros|nm,num
Deuteronômio|deuteronomio|dt,deut
Josué|josue|js,jos
Juízes|juizes|jz,jui
Rute|rute|rt
1 Samuel|#samuel|sm,sam,sa
2 Samuel|#samuel|sm,sam,sa
1 Reis|#reis|rs,re
2 Reis|#reis|rs,re
1 Crônicas|#cronicas|cr,cron
2 Crônicas|#cronicas|cr,cron
Esdras|esdras|ed,esd
Neemias|neemias|ne,nee
Ester|ester|et,est
Jó||
Salmos|salmos,salmo|sl,sal,sls
Provérbios|proverbios,proverbio|pv,prov,prv
Eclesiastes|eclesiastes|ec,ecl
Cantares|cantico dos canticos,canticos dos canticos,cantares de salomao,cantares,canticos|ct,cant
Isaías|isaias|is,isa
Jeremias|jeremias|jr,jer
Lamentações|lamentacoes de jeremias,lamentacoes|lm,lam
Ezequiel|ezequiel|ez,eze
Daniel|daniel|dn,dan
Oseias|oseias|os
Joel|joel|jl
Amós|amos|am
Obadias|obadias|ob
Jonas|jonas|jn
Miqueias|miqueias|mq,miq
Naum|naum|na
Habacuque|habacuque,habacuc|hc,hab
Sofonias|sofonias|sf
Ageu|ageu|ag
Zacarias|zacarias|zc,zac
Malaquias|malaquias|ml,mal
Mateus|mateus|mt,mat
Marcos|marcos|mc
Lucas|lucas|lc,luc
João|joao|jo
Atos|atos dos apostolos,atos|at
Romanos|romanos|rm,rom
1 Coríntios|#corintios|co,cor
2 Coríntios|#corintios|co,cor
Gálatas|galatas|gl,gal
Efésios|efesios|ef,efe
Filipenses|filipenses|fp,fl,flp
Colossenses|colossenses|cl,col
1 Tessalonicenses|#tessalonicenses|ts,tes,tess
2 Tessalonicenses|#tessalonicenses|ts,tes,tess
1 Timóteo|#timoteo|tm,tim
2 Timóteo|#timoteo|tm,tim
Tito|tito|tt
Filemom|filemom,filemon|fm
Hebreus|hebreus|hb,heb
Tiago|tiago|tg
1 Pedro|#pedro|pe,ped
2 Pedro|#pedro|pe,ped
1 João|#joao|jo
2 João|#joao|jo
3 João|#joao|jo
Judas|judas|jd
Apocalipse|apocalipse|ap,apoc`.split('\n').map(l=>l.split('|'));
const NOME=LIVROS.map(l=>l[0]);

// Tira acento e caixa mantendo o mesmo comprimento, para os índices valerem no texto original.
const fold=s=>s.replace(/[\s\S]/g,c=>(c.normalize('NFD')[0]||c).toLowerCase()[0]);
const vde=(B,b,c,v)=>B?.[b]?.[c-1]?.[v-1]||'';
function vtext(b,c,v){let t=vde(BIB,b,c,v);if(!t&&BIBS)for(const k in BIBS)if(t=vde(BIBS[k],b,c,v))break;return t}
// Tira aspas que ficaram sem par ao recortar o versículo do capítulo.
const arruma=t=>{t=t.replace(/\s+/g,' ').trim();const n=c=>t.split(c).length-1;return n('“')!=n('”')||/^“[^“”]*”$/.test(t)?t.replace(/[“”]/g,''):t};
const toksDe=(b,vs)=>Object.values(BIBS).map(B=>vs.flatMap(([c,v])=>toks(vde(B,b,c,v)))); // uma lista por tradução

const PLAIN={},NUMB={};
LIVROS.forEach(([n,cheio,abr],i)=>{[...cheio.split(',').map(x=>[x,1]),...abr.split(',').map(x=>[x,0])].forEach(([a,full])=>{if(!a)return;
  if(cheio[0]=='#'){a=a.replace('#','');(NUMB[a]??={full,ids:{}}).ids[n[0]]=i}else PLAIN[a]={full,id:i}})});
const alt=o=>Object.keys(o).sort((a,b)=>b.length-a.length).join('|').replace(/ /g,'\\s+');
const NPRE='(?:([123])\\s*(?:[ªº°]|[ao](?![a-z]))?\\s*|(i{1,3})\\s+|(primeir|segund|terceir)[ao]\\s+(?:(?:carta|epistola|livro)\\s+)?(?:de\\s+paulo\\s+)?(?:(?:a|aos|de|do|dos|das)\\s+)?)';
const RX_NUMB=`${NPRE}(${alt(NUMB)})(?![a-z])`;
const RX_REF=new RegExp(`(?<![a-z0-9])(?:${RX_NUMB}|(${alt(PLAIN)})(?![a-z]))\\.?\\s*,?\\s*(?:(?:no\\s+)?(?:capitulos?|caps?\\.?)\\s*)?(\\d{1,3})(?!\\d)(?:(\\s*:\\s*|[.]|\\s*,\\s*|\\s*,?\\s*(?:e\\s+|do\\s+|no\\s+)?(?:versiculos?|versos?|vers?\\.?|vv?\\.?)\\s*)(\\d{1,3})(?!\\d)[a-c]?(?![a-z]))?`,'g');
const RX_PROXLIVRO=new RegExp('^'+RX_NUMB);
const RX_UNID=/^\s*(?:%|anos?|dias?|mes(?:es)?|semanas?|horas?|h\b|min|minutos?|segundos?|vezes|pessoas|homens|mulheres|jovens|mil\b|milhoes|milhao|bilhoes|reais|por\s+cento|pontos?|licoes|passos|razoes|motivos|coisas|filhos|km|kg|metros)/;
// Abreviações que também são palavras comuns: só valem com sinais mais fortes.
const AMBIG=new Set('os na am ne ed et at ex is mal sal num dan col cor tim rom gen tes re sa ef ob ag'.split(' '));
const NOMES=new Set('samuel ester rute daniel joel amos jonas mateus marcos lucas joao tiago tito judas pedro josue esdras timoteo zacarias ezequiel jeremias isaias'.split(' '));

function lista(f,pos,b,c,v){ // lê "-18", "a 18", "e 20", ", 22", "; 4:6"… a partir de pos
  const out=[],cur={b,vs:[[c,v]]};out.push(cur);let last=v,alvo=cur;
  for(;;){const r=f.slice(pos);let m=r.match(/^\s*(?:[-–—]|(?:ao|ate|a)\s+(?:o\s+)?)\s*(?:(?:versiculo|v\.?)\s*)?(\d{1,3})(?:\s*[:.]\s*(\d{1,3}))?(?!\d)[a-c]?(?![a-z])/),faixa=!!m;
    if(!m)m=r.match(/^\s*(?:[,;&]|e\s)\s*(\d{1,3})(?:\s*[:.]\s*(\d{1,3}))?(?!\d)[a-c]?(?![a-z])/);
    if(!m)break;const ini=pos+m[0].search(/\d/);if(RX_PROXLIVRO.test(f.slice(ini))||RX_UNID.test(f.slice(pos+m[0].length)))break;
    const n=+m[1],n2=m[2]&&+m[2];
    if(faixa&&n2){if(n<=c||n-c>2||!vtext(b,n,n2))break;for(let k=c,w=last+1;k<=n;k++,w=1)for(;vtext(b,k,w)&&(k<n||w<=n2);w++)alvo.vs.push([k,w]);c=n;last=n2}
    else if(n2){if(!vtext(b,n,n2))break;c=n;last=n2;alvo={b,vs:[[c,last]]};out.push(alvo)}
    else{if(n<=last||!vtext(b,c,n))break;for(let k=faixa?last+1:n;k<=n;k++)alvo.vs.push([c,k]);last=n}
    pos+=m[0].length}
  return{out,pos}}

// Acha as referências de uma linha: [{b,vs:[[cap,vers]…],s,e,cap?,inv?}]
function refs(l){const f=fold(l),o=[];RX_REF.lastIndex=0;let m;
  while(m=RX_REF.exec(f)){const num=m[1]||(m[2]&&m[2].length)||(m[3]&&{p:1,s:2,t:3}[m[3][0]]),nome=(m[4]||m[5]).replace(/\s+/g,' '),c=+m[6],sep=m[7],v=m[8]&&+m[8];
    let end=m.index+m[0].length;const back=()=>{RX_REF.lastIndex=m.index+Math.max(1,m[0].search(/[a-z]/)+1)};
    let info,b;if(m[4]){info=NUMB[nome];b=info.ids[num]}else{info=PLAIN[nome];b=info.id}
    if(b==null){back();continue}
    const ni=f.indexOf(nome.split(' ')[0],m.index),orig=l.slice(ni,ni+nome.length),maiu=orig[0]!=orig[0].toLowerCase();
    let cheio=info.full;if(nome=='jo'&&!m[4]&&/^j[óÓ]/i.test(orig)){b=17;cheio=1}
    const dep=f.slice(end),sozinha=l.trim().length-m[0].length<6||/[(\[]\s*$/.test(l.slice(0,m.index));
    if(v){if(RX_UNID.test(dep)&&!/:/.test(sep)){back();continue}
      if(!cheio&&!m[4]){if(!maiu&&(!/:/.test(sep)||AMBIG.has(nome))){back();continue}
        if(AMBIG.has(nome)&&!/:|v/.test(sep)&&!sozinha&&/^(os|na|am|mal|sal|num|ex|at)$/.test(nome)){back();continue}}
      if(!vtext(b,c,v)){if(!cheio||!/:|v/.test(sep)){back();continue}o.push({b,vs:[[c,v]],s:m.index,e:end,inv:1});continue}
      const r=lista(f,end,b,c,v);r.out.forEach((x,i)=>o.push({...x,s:i?r.pos:m.index,e:r.pos}));RX_REF.lastIndex=r.pos;continue}
    // só o capítulo: "Salmo 23", "Romanos 8"
    if(!maiu||RX_UNID.test(dep)||AMBIG.has(nome)&&!cheio){back();continue}
    if(BIB?.[b]?.length==1&&vtext(b,1,c)){const r=lista(f,end,b,1,c);r.out.forEach(x=>o.push({...x,s:m.index,e:r.pos}));RX_REF.lastIndex=r.pos;continue}
    if(!BIB?.[b]?.[c-1]){back();continue}
    if(NOMES.has(nome)&&!m[4]&&!sozinha&&!/(?:\bem|livro de|ler|leia|leitura:?|texto(?: base)?:?|evangelho de|segundo)\s*$/.test(f.slice(0,m.index))){back();continue}
    o.push({b,vs:BIB[b][c-1].map((_,i)=>[c,i+1]),s:m.index,e:end,cap:1})}
  return o}

function rotulo(b,vs){ // "João 3:16-18,20"
  let o='',c0=0;for(let i=0;i<vs.length;){let j=i;while(j+1<vs.length&&(vs[j+1][0]==vs[j][0]?vs[j+1][1]==vs[j][1]+1:vs[j+1][1]==1&&!vtext(b,vs[j][0],vs[j][1]+1)))j++;
    const[a,v]=vs[i],[z,w]=vs[j];o+=(c0==a?',':(c0?'; ':'')+a+':')+v+(i==j?'':'-'+(z!=a?z+':':'')+w);c0=z;i=j+1}
  return NOME[b]+' '+o}

/* busca por texto */
const palavras=s=>fold(s).match(/[a-z]{2,}/g)||[];
const radical=w=>w.length>5?w.slice(0,5):w,toks=s=>palavras(s).map(radical);
let IDX=null;
function indice(){if(IDX||!BIB)return IDX;const ids=[],post=new Map(),T=Object.values(BIBS);T[0].forEach((L,b)=>L.forEach((C,c)=>{const n=Math.max(...T.map(B=>B[b]?.[c]?.length||0));for(let v=0;v<n;v++){const id=ids.length,S=new Set();ids.push([b,c+1,v+1]);T.forEach(B=>toks(vde(B,b,c+1,v+1)).forEach(w=>S.add(w)));S.forEach(w=>{const p=post.get(w);p?p.push(id):post.set(w,[id])})}}));
  return IDX={ids,post}}
const peso=w=>{const p=IDX.post.get(w);return Math.log(31106/((p?p.length:0)+1))};
const soma=S=>{let n=0;S.forEach(w=>n+=peso(w));return n};
function compara(A,B){const a=new Set(A),b=new Set(B);let n=0;a.forEach(w=>{if(b.has(w))n+=peso(w)});const pa=soma(a),pb=soma(b);return{f1:pa+pb?2*n/(pa+pb):0,cont:pa?n/pa:0}}
const comparaT=(A,Bs)=>Bs.map(B=>compara(A,B)).reduce((x,y)=>y.f1>x.f1?y:x),seguidasT=(A,Bs)=>Math.max(...Bs.map(B=>seguidas(A,B)));
function seguidas(A,B){let best=0,p=new Uint16Array(B.length+1);for(const x of A){const q=new Uint16Array(B.length+1);for(let j=0;j<B.length;j++)if(B[j]==x){q[j+1]=p[j]+1;if(q[j+1]>best)best=q[j+1]}p=q}return best}
// Versículos muito citados cuja redação popular difere bastante das traduções embutidas.
const FAMOSOS=`Fp 4:13|tudo posso naquele que me fortalece
Fp 4:4|alegrem-se sempre no Senhor novamente direi alegrem-se
Fp 4:6|não andem ansiosos por coisa alguma mas em tudo pela oração e súplicas e com ação de graças apresentem seus pedidos a Deus
Fp 4:19|o meu Deus suprirá todas as necessidades de vocês de acordo com as suas gloriosas riquezas em Cristo Jesus
Jo 3:16|porque Deus tanto amou o mundo que deu o seu Filho Unigênito para que todo o que nele crer não pereça mas tenha a vida eterna
Jo 8:32|conhecerão a verdade e a verdade os libertará
Jo 14:6|eu sou o caminho a verdade e a vida ninguém vem ao Pai a não ser por mim
Jo 16:33|neste mundo vocês terão aflições contudo tenham ânimo eu venci o mundo
Jr 29:11|porque sou eu que conheço os planos que tenho para vocês diz o Senhor planos de fazê-los prosperar e não de causar dano planos de dar a vocês esperança e um futuro
Js 1:9|seja forte e corajoso não se apavore nem desanime pois o Senhor o seu Deus estará com você por onde você andar
Is 41:10|por isso não tema pois estou com você não tenha medo pois sou o seu Deus eu o fortalecerei e o ajudarei
Is 40:31|mas aqueles que esperam no Senhor renovam as suas forças voam alto como águias correm e não ficam exaustos andam e não se cansam
Rm 8:28|sabemos que Deus age em todas as coisas para o bem daqueles que o amam dos que foram chamados de acordo com o seu propósito
Rm 8:31|se Deus é por nós quem será contra nós
Rm 12:2|não se amoldem ao padrão deste mundo mas transformem-se pela renovação da sua mente
Mt 6:33|busquem em primeiro lugar o Reino de Deus e a sua justiça e todas essas coisas serão acrescentadas a vocês
Mt 11:28|venham a mim todos os que estão cansados e sobrecarregados e eu darei descanso a vocês
Mt 28:19|portanto vão e façam discípulos de todas as nações batizando-os em nome do Pai e do Filho e do Espírito Santo
Hb 11:1|a fé é a certeza daquilo que esperamos e a prova das coisas que não vemos
2Tm 1:7|pois Deus não nos deu espírito de covardia mas de poder de amor e de equilíbrio
2Co 5:17|se alguém está em Cristo é nova criação as coisas antigas já passaram eis que surgiram coisas novas
2Co 12:9|minha graça é suficiente a você pois o meu poder se aperfeiçoa na fraqueza
Ef 2:8|pois vocês são salvos pela graça por meio da fé e isto não vem de vocês é dom de Deus
1Pe 5:7|lancem sobre ele toda a sua ansiedade porque ele tem cuidado de vocês
1Jo 1:9|se confessarmos os nossos pecados ele é fiel e justo para perdoar os nossos pecados e nos purificar de toda injustiça
1Jo 4:18|no amor não há medo ao contrário o perfeito amor expulsa o medo
Pv 3:5|confie no Senhor de todo o seu coração e não se apoie em seu próprio entendimento
Sl 23:1|o Senhor é o meu pastor de nada terei falta
Sl 37:5|entregue o seu caminho ao Senhor confie nele e ele agirá
Sl 46:1|Deus é o nosso refúgio e a nossa fortaleza auxílio sempre presente na adversidade
Lm 3:22|graças ao grande amor do Senhor é que não somos consumidos pois as suas misericórdias são inesgotáveis
Hb 11:1|ora a fé é o firme fundamento das coisas que se esperam e a prova das coisas que se não veem
Hb 11:1|ora a fé é a certeza de coisas que se esperam a convicção de fatos que se não veem
Hb 11:6|ora sem fé é impossível agradar a Deus
Rm 10:17|de sorte que a fé é pelo ouvir e o ouvir pela palavra de Deus
Rm 10:17|e assim a fé vem pela pregação e a pregação pela palavra de Cristo
Rm 8:28|e sabemos que todas as coisas contribuem juntamente para o bem daqueles que amam a Deus
Rm 12:2|e não vos conformeis com este mundo mas transformai-vos pela renovação do vosso entendimento
Mt 6:33|buscai primeiro o reino de Deus e a sua justiça e todas estas coisas vos serão acrescentadas
Mt 11:28|vinde a mim todos os que estais cansados e oprimidos e eu vos aliviarei
Jo 8:32|e conhecereis a verdade e a verdade vos libertará
Js 1:9|esforça-te e tem bom ânimo não pasmes nem te espantes porque o Senhor teu Deus é contigo por onde quer que andares
1Pe 5:7|lançando sobre ele toda a vossa ansiedade porque ele tem cuidado de vós
Ef 2:8|porque pela graça sois salvos por meio da fé e isto não vem de vós é dom de Deus
Is 40:31|mas os que esperam no Senhor renovarão as suas forças subirão com asas como águias correrão e não se cansarão caminharão e não se fatigarão
Sl 119:105|a tua palavra é lâmpada que ilumina os meus passos e luz que clareia o meu caminho`.split('\n').map(l=>l.split('|'));
let FAM=null;
function famoso(A){FAM??=[...FAMOSOS.map(([r,t])=>({r:refs(r)[0],T:toks(t)})),...Object.entries(meus()).map(([r,t])=>({r:refs(r)[0],T:toks(t)}))].filter(x=>x.r&&x.T.length);let m=null;FAM.forEach(x=>{const q=compara(A,x.T),s=seguidas(A,x.T);if(s>=Math.min(5,x.T.length)&&q.cont>=.75&&q.f1>=.55&&(!m||q.f1>m.f1))m={...q,seg:s,b:x.r.b,vs:x.r.vs,n:A.length,certoF:1,pesoT:99}});return m}

/* seus versículos: o texto da sua tradução fica guardado e volta quando só houver a referência */
let MEUS=null;
function meus(){if(!MEUS)try{MEUS=JSON.parse(localStorage.getItem('gsc-meus')||'{}')}catch(e){MEUS={}}return MEUS}
function guarda(ref,t){t=(t||'').replace(/\*\*/g,'').trim();if(!ref||t.length<12||meus()[ref]==t)return;meus()[ref]=t;FAM=null;try{localStorage.setItem('gsc-meus',JSON.stringify(MEUS))}catch(e){}}
function meuTexto(b,vs){const m=meus(),r=m[rotulo(b,vs)];if(r)return{t:r,p:null};const p=vs.map(v=>m[rotulo(b,[v])]);return p.every(Boolean)?{t:p.join(' '),p}:null}
// Descobre de qual versículo é um texto colado sem referência.
function achaTexto(t){indice();const A=toks(t),S=new Set(A);if(A.length<5||!IDX)return null;const fa=famoso(A);if(fa)return fa;const pt=new Map();
  S.forEach(w=>{const p=IDX.post.get(w);if(p&&p.length<4000){const k=peso(w);p.forEach(id=>pt.set(id,(pt.get(id)||0)+k))}});
  const top=[...pt].sort((a,b)=>b[1]-a[1]).slice(0,8);let best=null;
  for(const[id]of top)for(let ini=id-2;ini<=id;ini++)for(let n=1;n<=4;n++){if(ini<0||ini+n<=id)continue;const R=IDX.ids.slice(ini,ini+n);if(R.length<n||R[0][0]!=R[n-1][0]||R[0][1]!=R[n-1][1])continue;
    for(const B of toksDe(R[0][0],R.map(x=>[x[1],x[2]]))){const q=compara(A,B),nota=q.cont-.05*(n-1)+.1*q.f1;if(!best||nota>best.nota+1e-6)best={nota,cont:q.cont,f1:q.f1,b:R[0][0],vs:R.map(x=>[x[1],x[2]])}}}
  if(!best)return null;best.seg=seguidasT(A,toksDe(best.b,best.vs));best.n=A.length;best.pesoT=soma(S);return best}
