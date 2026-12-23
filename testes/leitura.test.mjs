// node --test testes/
import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import zlib from 'node:zlib';
const src=f=>new URL('../src/'+f,import.meta.url),ler=f=>fs.readFileSync(src(f),'utf8');
const B=Object.fromEntries(['bpm','nbv','liv'].map(k=>[k,JSON.parse(zlib.gunzipSync(fs.readFileSync(src(`dados/${k}.json.gz`))))]));
export const {parse,dividir,dividirEmDois,juntar,emendam,limpaColado,guarda,refs}=new Function('B',ler('js/03-biblia.js').replace(/const BIBP=.*\n/,'')+ler('js/04-leitura.js')+';usaBiblias(B);return{parse,dividir,dividirEmDois,juntar,emendam,limpaColado,guarda,refs}')(B);
const ref=t=>parse('TITULO GERAL\n\n'+t).verses.map(v=>v.ref).join(' | ');
const casos={
 'João 3.16':'João 3:16','Jo 3:16':'João 3:16','jo 3:16':'João 3:16','I Coríntios 13:4':'1 Coríntios 13:4','1ª Coríntios 13:4-7':'1 Coríntios 13:4-7','1Co 13.4':'1 Coríntios 13:4',
 'Primeira Coríntios 13:4':'1 Coríntios 13:4','Segunda carta de Paulo a Timóteo 1:7':'2 Timóteo 1:7','João capítulo 3 versículo 16':'João 3:16','João 3, versículos 16 a 18':'João 3:16-18',
 'Mateus 5:3 ao 12':'Mateus 5:3-12','Mateus 5:3 até 12':'Mateus 5:3-12','João 3:16a':'João 3:16','Gênesis 1:31-2:3':'Gênesis 1:31-2:3','Rm. 8:28':'Romanos 8:28','Hebreus 11, 1':'Hebreus 11:1',
 'Fp 4.13; 4:6':'Filipenses 4:13 | Filipenses 4:6','João 3:16 e 20 anos depois':'João 3:16','João 3:16, 1 Pedro 2:9':'João 3:16 | 1 Pedro 2:9','Atos dos Apóstolos 2:42':'Atos 2:42','Judas 24':'Judas 1:24','Jó 1:21':'Jó 1:21','JÓ 1:21':'Jó 1:21',
 '1. João 3:16':'João 3:16','(Is 53.5)':'Isaías 53:5','Mt 6:9-13,33':'Mateus 6:9-13,33','Salmo 23':'Salmos 23:1-6',
 'Os 10,5 milhões de pessoas':'','Chegamos na 3.1 hoje':'','Reunião is 19:30':'','Marcos 10 anos depois voltou':'','O Daniel 3 vezes ao dia orava':'','Encontro dia 12.5 às 19:30':'','Os 3 amigos de Daniel':''};
for(const[t,e]of Object.entries(casos))test('ref: '+t,()=>assert.equal(ref(t),e));
const um=(t)=>parse('TITULO GERAL\n\n'+t).verses;
test('versículo sem referência',()=>{for(const[t,e]of[['Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito','João 3:16'],['“Tudo posso naquele que me fortalece”','Filipenses 4:13'],['O Senhor é o meu pastor; nada me faltará.','Salmos 23:1'],
 ['"Venham a mim, todos os que estão cansados e sobrecarregados, e eu lhes darei descanso."','Mateus 11:28'],['Ora, a fé é o firme fundamento das coisas que se esperam, e a prova das coisas que se não veem.','Hebreus 11:1'],['Vocês são a luz do mundo. Não se pode esconder uma cidade construída sobre um monte.','Mateus 5:14'],['Consagre ao Senhor tudo o que você faz, e os seus planos serão bem-sucedidos.','Provérbios 16:3'],['Portanto, submetam-se a Deus. Resistam ao diabo, e ele fugirá de vocês.','Tiago 4:7']])assert.equal(um(t)[0]?.ref,e,t)});
test('frase comum não vira versículo',()=>{for(const t of['Deus tem um plano para a sua vida e quer te usar nesta geração.','Muitas vezes deixamos o medo tomar conta do nosso coração.','“Quem tem Deus tem tudo, quem não tem Deus não tem nada.”','Jesus nos chama para viver em amor e servir uns aos outros todos os dias.','A fé não é um sentimento, é uma decisão que tomamos todos os dias.','Precisamos orar sem cessar e confiar no Senhor em todo tempo da nossa vida.'])assert.equal(um(t).length,0,t+' -> '+um(t)[0]?.ref)});
test('comentário não é usado como texto do versículo',()=>{const v=um('Isaías 41:10\nQuando sentimos medo, precisamos lembrar que Deus está do nosso lado sempre.')[0];assert.equal(v.warn,'acf');assert.match(v.text,/^Não tenha medo, pois eu estou/)});
test('outra tradução é aceita',()=>{const v=um('2 Timóteo 1:7 (NVT)\n"Pois Deus não nos deu um Espírito que produz temor e covardia, mas sim que nos dá poder, amor e autocontrole."\nIsso muda tudo.')[0];assert.match(v.text,/^Pois Deus.*autocontrole\.$/)});
test('texto antes da referência, no meio do parágrafo',()=>{const v=um('Paulo ensina isso quando diz: "Alegrem-se sempre no Senhor. Novamente direi: alegrem-se!" (Filipenses 4:4). É uma ordem.')[0];assert.equal(v.text,'Alegrem-se sempre no Senhor. Novamente direi: alegrem-se!')});
test('números dos versículos saem do texto',()=>{const v=um('Mateus 5:3-5\n3 Bem-aventurados os pobres de espírito, porque deles é o reino dos céus;\n4 Bem-aventurados os que choram, porque eles serão consolados;\n5 Bem-aventurados os mansos, porque eles herdarão a terra;')[0];assert.doesNotMatch(v.text,/\d/);assert.equal(v.partes.length,3)});
test('passagem longa é dividida por versículo',()=>{const d=dividir(um('Salmos 91:1-8')[0]);assert.ok(d.length>1);assert.equal(d[0].ref.startsWith('Salmos 91:1-'),true);assert.ok(d.every(x=>x.text.length<=460))});
const ESTUDO=fs.readFileSync(new URL('estudo.txt',import.meta.url),'utf8');
test('estudo completo',()=>{const r=parse(ESTUDO);assert.equal(r.title,'A fé que vence o medo');
 assert.deepEqual(r.verses.filter(v=>!v.off).map(v=>v.ref),['2 Timóteo 1:7','Isaías 41:10','Romanos 10:17','Mateus 14:29-31','1 João 4:18','Salmos 56:3']);
 assert.deepEqual(r.points.filter(p=>p.kind=='topico').map(p=>p.text),['O medo não vem de Deus','A fé cresce quando ouvimos a Palavra','Olhe para Jesus, não para o vento'])});
test('subtítulo com emoji não entra no versículo',()=>{const r=parse('TITULO GERAL\n\n➡️ Você foi escolhido\nAntes que te formasse no ventre te conheci (Jeremias 1:5)\n➡️ Você foi comprado');assert.match(r.verses[0].text,/^Antes que te formasse/);assert.doesNotMatch(r.verses[0].text,/Você foi/);assert.equal(r.points[0].text,'Você foi escolhido')});
test('citação entre aspas entra inteira',()=>assert.match(um('Cl 3:13 "Suportem-se uns aos outros e perdoem as queixas que tiverem uns contra os outros. Perdoem como o Senhor lhes perdoou."')[0].text,/lhes perdoou\.$/));
test('citação depois de "o Senhor promete:" entra desde o começo',()=>{const v=parse(ESTUDO).verses.find(v=>v.ref=='Isaías 41:10');assert.match(v.text,/^Por isso não tema.*vitoriosa\.$/)});
test('citação de outra pessoa depois da referência não vira o versículo',()=>{const v=um('Leia João 15:5. Como dizia minha avó: "Quem planta com paciência colhe com alegria no tempo certo da vida."')[0];assert.match(v.text,/^Eu sou a videira/)});
const COMUNS=`Deus não escolhe os capacitados, ele capacita os escolhidos para a sua obra.
A oração muda as coisas porque muda primeiro o coração de quem ora.
Quando entendemos o amor de Deus, paramos de tentar merecer a sua graça.
Jesus morreu na cruz para que eu e você pudéssemos ter vida e liberdade.
O Espírito Santo nos ajuda nos momentos em que somos mais fracos e cansados.
Precisamos buscar a Deus em primeiro lugar todos os dias da nossa semana.
Muitas pessoas vivem presas ao passado e não conseguem enxergar o que Deus está fazendo.
O Senhor é bom e quer cuidar da sua família nesta semana que começa.
Você não está sozinho nessa caminhada, a igreja é a sua família.
Pedro negou Jesus três vezes, mas foi restaurado e se tornou um grande líder.
Paulo escreveu essa carta quando estava preso e mesmo assim falou de alegria.
Davi era apenas um pastor de ovelhas quando Deus o escolheu para ser rei de Israel.
“Fé é dar o primeiro passo mesmo quando você não vê toda a escada.”
Quem ama de verdade perdoa, serve e caminha junto com o irmão até o fim.
O inimigo quer roubar a sua paz, mas Deus já preparou a sua vitória.
Nós somos chamados para fazer discípulos e cuidar uns dos outros com amor.
Moisés passou quarenta anos no deserto antes de libertar o povo do Egito.
Confie em Deus de todo coração, porque ele sabe o que é melhor para você.`.split('\n');
test('18 frases de pregação não entram marcadas como versículo',()=>{const e=COMUNS.filter(t=>um(t).some(v=>!v.off));assert.deepEqual(e,[]);const s=COMUNS.filter(t=>um(t).length);assert.ok(s.length<=1,'sugestões demais: '+s.join(' / '))});
test('versículo copiado da internet é limpo',()=>{const v=refs('João 3:16-17')[0];assert.equal(limpaColado('“¹⁶ Porque Deus tanto amou o mundo. ¹⁷ Pois Deus enviou o seu Filho.”\nJoão 3:16-17 NVI\nhttps://bible.com/pt/bible/129/JHN.3.16-17.NVI',v.b,v.vs),'Porque Deus tanto amou o mundo. Pois Deus enviou o seu Filho.')});
test('texto já usado volta quando só há a referência',()=>{guarda('Salmos 133:1','Como é bom e agradável quando os irmãos convivem em união!');const v=um('Salmos 133:1')[0];assert.equal(v.text,'Como é bom e agradável quando os irmãos convivem em união!');assert.equal(v.warn,'')});
test('dividir e juntar são opostos',()=>{const v=um('Oséias 1:1-9')[0];assert.equal(v.ref,'Oseias 1:1-9');const d=dividir(v);assert.ok(d.length>=3);d.slice(1).forEach((x,i)=>assert.ok(emendam(d[i],x)));const j=juntar(d);assert.equal(j.ref,v.ref);assert.equal(j.text.replace(/[“”]/g,''),v.text.replace(/[“”]/g,''));
 const[a,b]=dividirEmDois(um('João 11:35-36')[0]);assert.equal(juntar([a,b]).ref,'João 11:35-36');const f=dividirEmDois(um('João 3:16')[0]);assert.ok(emendam(...f));assert.equal(juntar(f).text,um('João 3:16')[0].text)});
test('passagens diferentes não se juntam',()=>{const[a]=um('João 3:16'),[b]=um('João 3:18'),[c]=um('Romanos 3:17');assert.equal(emendam(a,b),false);assert.equal(emendam(a,c),false)});
