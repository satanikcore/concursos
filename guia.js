/* Orientação local. Enunciado, opções, correção e notas privadas nunca deixam o navegador. */
const guideBase=q=>q.originalId||q.id;
const guideNorm=s=>revisionNormalize(s).replace(/([a-z])-\s+([a-z])/g,'$1$2').replace(/\s+/g,' ').trim();
const guideLetter=i=>String.fromCharCode(65+i);
function guideCase(q){
 const id=guideBase(q);
 const custom={'furb-39-111':'lindb','furb-39-114':'lindb','furb-39-115':'lindb','furb-40-127':'poderes','furb-40-128':'natureza'};
 return guideCases.find(c=>q.topic===c.topic&&(custom[id]===c.id||id==='verificar-'+c.id||(!/^furb-/.test(id)&&c.test.test(guideNorm(q.stem)))));
}
const guideSpecificFor=q=>guideSpecific[guideBase(q)];
function guideSource(q){
 const source=String(teachingExplanations[guideBase(q)]||q.explanation||'').trim().replace(/^correta[.:]\s*/i,'');
 if(!q.originalId)return source;
 const orig=revisionIndex().byId.get(guideBase(q));
 return source.replace(/\b(alternativa|letra|opção)\s+([A-E])\b/gi,(raw,kind,l)=>{
  const pos=q.options.indexOf(orig?.options[l.toUpperCase().charCodeAt(0)-65]);
  return pos<0?raw:kind+' '+guideLetter(pos);
 });
}
const guideStop=new Set('ainda alem apenas assinale alternativa afirmativa afirma afirmações apresenta apresenta-se adequado administrativa administrativo analise abaixo base cada camara caso como comum comissao conforme considere correta corretamente deve devem determinada determinado direito exposto esta esse esses essa entre exemplo exceto forma hipotetica incorreta incorreto indique leis municipal normas objeto opcao opcoes para pelo pela pelos pelas pode podem publica publico quais qual quanto questao referente relacao regra respeito resposta segundo seja sobre situacao todas todos trata termos seguinte seguintes'.split(' '));
function guideTokens(text){
 return new Set((guideNorm(text).match(/[a-z]{4,}|\d+(?:[,.]\d+)?%?/g)||[]).filter(w=>!guideStop.has(w)));
}
function guideOverlap(a,b){
 let score=0;for(const word of a)if(b.has(word))score+=Math.min(10,word.length);
 return score;
}
function guideBest(texts,words){
 return texts.map(t=>[t,guideOverlap(guideTokens(t),words)]).sort((a,b)=>b[1]-a[1])[0]||['',0];
}
function guideKit(q){
 const code=revisionGroup(q).split(':')[1],n=q.topic.slice(5);
 const section=code&&/^\d{3}$/.test(code)?code.split('').join('.'):'';
 let kit=cheatNotes[cheatKey(q.topic,section)]||cheatNotes[n];
 if(!kit){
  const choices=Object.entries(cheatNotes).filter(([k])=>k.startsWith(n+':')).map(([,v])=>v);
  const words=guideTokens(q.stem);
  kit=choices.sort((a,b)=>guideOverlap(guideTokens(b.flat().join(' ')),words)-guideOverlap(guideTokens(a.flat().join(' ')),words))[0];
 }
 const [ideas=[],rules=[],examples=[],traps=[]]=kit||[];
 const terms=guideTokens(q.stem),best=items=>guideBest(items,terms)[0];
 return {idea:best(ideas),rule:best(rules),example:best(examples),trap:best(traps),lines:[...ideas,...rules,...traps]};
}
function guideNegative(q){
 const raw=q.stem.replace(/“[^”]*”|"[^"]*"|’[^’]*’/g,'').slice(-310);
 const text=guideNorm(raw);
 return /\b(exceto|incorret[oa]s?|incorretamente|errad[ao])\b/.test(text)||/\b(falsa|falso)\s*[:.?]?$/.test(text)||
  /NÃO\s+(é|se aplica|pode|constitui|integra|corresponde|representa|faz parte|pertence|admite)\b/i.test(raw.replace(/não/g,''))||
  /(qual|alternativa|opcao|assinale|indique)[^.!?]{0,85}\bnao (pode|e|constitui|se enquadra|pertence)\b[^.!?]*[?:.]?$/.test(text);
}
function guideShort(s,limit=165){
 const clean=String(s||'').replace(/\s+/g,' ').trim();
 if(clean.length<=limit)return clean;
 const part=clean.slice(0,limit);
 return part.slice(0,Math.max(part.lastIndexOf(' '),limit-22)).trim()+'…';
}
function guidePlain(q){
 const m=guideBase(q).match(/^furb-(?:39|40)-(\d+)$/);
 const custom=guideSpecificFor(q)?.[0]||guideCase(q)?.plain||(m&&guidePrompts[m[1]]);
 if(custom)return custom;
 // Manter dados, lacunas, números, negações e trechos que o aluno precisa interpretar.
 const stem=q.stem.trim().replace(/([a-zá-ú])-\s+([a-zá-ú])/gi,'$1$2');
 const changes=[
 [/\b(?:assinale|marque|aponte|identifique|indique|selecione) (?:a )?(?:alternativa|opção|assertiva|proposição|afirmativa)/gi,'Escolha a opção'],
 [/à luz d[oa]s? /gi,'Segundo '],[/no que (?:tange|diz respeito|se refere) (?:ao |à |aos |às |a )/gi,'Sobre '],
 [/com base n[oa]s? /gi,'Segundo '],[/de acordo com (?:a |o )?/gi,'Segundo '],
 [/acerca d[oa]s? /gi,'Sobre '],[/tendo em vista|levando em consideração/gi,'Considerando'],
 [/é correto afirmar que(?=\s*[:.]?\s*$)/gi,'qual afirmação está certa?'],[/é incorreto afirmar que(?=\s*[:.]?\s*$)/gi,'qual afirmação está errada?'],
 [/é correto afirmar que/gi,'escolha a opção certa para completar a frase →'],[/é incorreto afirmar que/gi,'escolha a opção errada para completar a frase →'],
 [/no que concerne (?:ao |à |aos |às )/gi,'Sobre '],[/de que forma/gi,'como'],[/em consonância com/gi,'segundo'],[/no tocante (?:ao |à |aos |às )/gi,'Sobre '],
 [/no contexto d[oa]s? /gi,'Sobre '],[/é (?:tecnicamente )?denominad[ao]/gi,'recebe o nome de'],[/é imprescindível/gi,'é necessário'],
 [/em conformidade com/gi,'segundo'],[/respectivamente/gi,'nessa ordem'],[/com o intuito de/gi,'para'],[/possui a prerrogativa de/gi,'tem o poder de'],
 [/\bno qual\b/gi,'em que'],[/\ba qual se refere\b/gi,'de que trata'],[/\bpor meio d[oa]s? quais\b/gi,'que'],[/\befetuar\b/gi,'fazer'],[/\bpreviamente\b/gi,'antes'],
 [/\blavra\b/gi,'redige'],[/\bpreconiza\b/gi,'estabelece'],[/\baduz\b/gi,'diz'],[/\bconfigura-se\b/gi,'é'],[/\bveda\b/gi,'proíbe'],
 [/\bpreceitua\b/gi,'diz'],[/\bafigura-se\b/gi,'parece'],[/\bobservância\b/gi,'cumprimento'],[/\bdirime\b/gi,'resolve'],
 [/corretamente (?:descreve|apresenta)/gi,'explica corretamente'],[/assinale a correta/gi,'Escolha a afirmação certa'],
 [/diante (?:do exposto|desse cenário|dessa situação)/gi,'Nesse caso'],[/situação hipotética/gi,'situação imaginária'],
 [/\b(?:supracitado|aludido|referido)\b/gi,'citado'],[/\bprerrogativas\b/gi,'poderes especiais'],[/\bdirimir\b/gi,'resolver'],
 [/\bnatureza jurídica\b/gi,'classificação no Direito'],[/\bno âmbito d[oa]\b/gi,'no contexto de'],
 [/\b(?:ressalvad[oa]s?|à exceção de)\b/gi,'exceto'],[/\bpossui o condão de\b/gi,'pode'],
 [/\bconsoante\b/gi,'segundo'],[/\bdepreende-se\b/gi,'pode-se concluir'],[/\bdispositivo legal\b/gi,'trecho da lei'],
 [/\bnos termos d[oa]s? /gi,'Segundo '],[/\bé vedado\b/gi,'é proibido'],[/\bdeverá\b/gi,'deve'],
 [/\b(?:em relação|relativamente) (?:ao |à |aos |às )/gi,'Sobre '],[/\binexecução\b/gi,'descumprimento'],
 [/\bincumbe\b/gi,'cabe'],[/\bqual das (?:alternativas|opções) (?:a seguir|abaixo)\b/gi,'Qual opção'],
 [/\bdeterminada (empresa|autoridade|pessoa)/gi,'uma $1'],[/\bdeterminado (órgão|servidor|setor)/gi,'um $1']
 ];
 let simple=stem.split(/(“[^”]*”|"[^"]*"|‘[^’]*’|’[^’]*’)/g).map((part,i)=>i%2?part:changes.reduce((v,[a,b])=>v.replace(a,b),part)).join('')
  .replace(/\?\s*[:.]/g,'?').replace(/([a-zà-ú]), (Escolha|Sobre|Segundo|Considerando|Nesse caso|Qual) /g,(_,v,w)=>v+', '+w.toLowerCase()+' ').trim();
 simple=simple.charAt(0).toUpperCase()+simple.slice(1);
 const n=Number(q.topic.slice(5)),st=guideNorm(stem);
 simple=simple.replace(/([a-zá-ú]) (Sobre|Segundo|Considerando|Escolha) /g,(_,letter,term)=>letter+' '+term.toLowerCase()+' ');
 const action=guideNegative(q)?'Confira a negação. Qual opção foge da regra pedida?':
  /\b(i{1,3}|iv)\s*[.\-–)]/.test(st)?'Julgue cada item por separado. Depois escolha a combinação que confere.':
  /lacuna|_{2,}/.test(st)?'Complete os espaços e releia a frase inteira.':
  /prazo|quantos dias/.test(st)?'Quanto tempo a regra dá para realizar essa ação?':
  /competencia|a quem|compete/.test(st)?'Quem tem autorização para fazer o que o enunciado descreve?':
  /sinonim|mesmo sentido|substitui/.test(st)?'Qual troca mantém a ideia original?':
  n>=23&&n<=35?'Que resultado você precisa obter com os dados abaixo?':
  n<=22?'Que opção atende ao que o trecho e a regra de português pedem?':
  'Qual regra se aplica à situação do enunciado?';
 const tail=simple.match(/(?:^|[.?!]\s+|,\s+)(?:escolha a opção |indique )(que |em que |na qual |correta sobre |incorreta sobre |cujo |cuja )([^?\n]+?)[:.]?$/i);
 if(tail&&tail[2].length>=14&&tail[2].length<215&&(!guideNegative(q)||guideNegative({stem:tail[0]}))){
  const lead=tail[1].toLowerCase();
  const phrasing=lead==='que '?'Qual opção ':lead==='em que '||lead==='na qual '?'Em qual opção ':lead.endsWith('sobre ')?'Qual afirmação está '+lead:'Qual é a opção '+lead;
  const extra=tail[2].replace(/^apresenta (?:corretamente )?um exemplo de /i,'exemplifica ').replace(/^descreve corretamente a natureza d[ao] /i,'explica o que é ').replace(/^preenche corretamente a lacuna/i,'completa a frase');
  return phrasing+extra.replace(/[:.]$/,'')+'?';
 }
 const ask=simple.replace(/^Escolha a opção que /i,'Qual opção ').replace(/[:.]$/,'');
 if(!guideNegative(q)&&simple.length<230&&/^(Qual|Quando|Quanto|Quem|Como|Em que|Em qual|Onde)\b/i.test(ask))return ask[0].toUpperCase()+ask.slice(1)+(ask.endsWith('?')?'':'?');
 if(simple===stem||simple.length>250){
  const last=simple.split(/(?<=[.!?])\s+(?=[À-ÚA-Z])/).at(-1);
  if(last&&last.length>=28&&n!==23&&(n<23||n>35)&&last.length<simple.length*.8&&!/^(?:[IV]+|\d+)[)\-.]/.test(last)&&!guideNegative(q)){
   const part=last.replace(/[:.]$/,'').replace(/^escolha a opção que /i,'Qual opção ');
   if(/^(?:qual |quando |quanto|como |por que |quem |onde |em que |em qual )/i.test(part))return part+(part.endsWith('?')?'':'?');
   return action+'\nFoque neste trecho → '+part;
  }
 }
 const short=guideNegative(q)?'Confira o que precisa ser descartado.':n>=23&&n<=35?'Faça uma lista com os valores e descubra o que falta.':n>=36?'Identifique quem age, em qual situação e sob qual regra.':'Localize a palavra ou a relação que está sendo testada.';
 return simple===stem?action+'\n'+short+'\n'+simple:(guideNegative(q)?action+'\n':'')+simple;
}
function guideCue(q){
 const st=guideNorm(q.stem),n=Number(q.topic.slice(5));
 if(guideNegative(q))return 'Localize a negação no comando. Marque mentalmente as opções que seguem a regra e procure a exceção pedida.';
 if(/prazo|dias uteis|quantos dias/.test(st))return 'Separe o número, a unidade e o evento que inicia a contagem. Qual desses três pontos muda entre as opções?';
 if(/competencia|a quem|compete/.test(st))return 'Transforme o enunciado em “quem pode fazer isso?”. Diferencie o órgão que propõe do que decide.';
 if(/\b(i{1,3}|iv)\s*[.\-–)]/.test(st))return 'Cubra as combinações. Julgue primeiro a afirmação mais fácil e descarte as combinações incompatíveis.';
 if(n===40&&/modalidade|pregao|leilao|concorrencia/.test(st))return 'Identifique o que o órgão quer comprar, vender ou selecionar. Separe o objeto da compra do critério usado para julgar.';
 if(n===40&&/dispensa|inexigibilidade/.test(st))return 'Comece perguntando se seria possível haver disputa. Depois examine o fundamento da contratação direta.';
 if(n===38&&/motivos determinantes/.test(st))return 'Compare o fato que o agente declarou com o que realmente ocorreu. A justificativa é verdadeira?';
 if(n===39&&/subjetivo|objetivo.*formal/.test(st))return 'Separe os sujeitos que fazem parte da estrutura das ações que eles realizam.';
 if(n===39&&/fonte/.test(st))return 'Quem produziu a orientação citada? Pense em legislador, estudioso, tribunal ou prática repetida.';
 return notebookTip({key:revisionGroup(q),topic:q.topic},q);
}
function guideSteps(q){
 const item=guideCase(q);
 if(item)return item.steps;
 const kit=guideKit(q),name=revisionGroupTitle(revisionGroup(q)),negative=guideNegative(q);
 const n=Number(q.topic.slice(5));
 const sample=(n>=36&&n<=41||n===16||n>=71)?guideExamples.find(([test])=>test.test(guideNorm(q.stem)))?.[1]:null;
 const ask=negative?'Procure a exceção pedida. Confira o alcance de “não”, “incorreta” ou “exceto” antes de marcar.':
  'O assunto é '+name+'. '+guideCue(q);
 const eliminate=negative?'Elimine o que cumpre a regra que a banca quer excepcionar. Faça a leitura de novo com a negação.':
  'Elimine uma opção de cada vez. '+(kit.trap||hintFor(q))+' Confira se a opção responde exatamente ao comando.';
 const info=[kit.idea,kit.rule].filter(Boolean);
 return [ask,sample||(kit.example?'Pense neste exemplo do assunto. '+kit.example:hintFor(q)),
  kit.idea+' '+(kit.rule||hintFor(q)),eliminate,
  [...new Set([...info,guideCue(q),kit.trap])].filter(Boolean).join('\n')];
}
function guideBatch(){
 return quizTopic.startsWith('revision:')?revisionBatches()[quizTopic.slice(9)]:null;
}
function guideLocked(){
 return !!guideBatch()?.check||guideBatch()?.guided?.phase==='fixacao'||quizTopic.startsWith('personal:')||quizTopic==='coach:verify'||/^mini\d+/.test(quizTopic);
}
function guideState(id=quizCurrent){
 const d=s.guideDrafts?.[quizTopic];
 return d?.id===id?d:{id,step:0};
}
function guideSet(action){
 if(!quizCurrent||quizFeedback||guideLocked())return;
 const d=guideState();
 if(action==='translate'){d.translated=!d.translated;d.used=true}
 if(action==='next'){d.step=Math.min(5,d.step+1);d.open=true;d.used=true}
 if(action==='toggle')d.open=!d.open;
 if(action==='first')d.first=!d.first;
 if(action==='lookup')d.used=true;
 s.guideDrafts??={};s.guideDrafts[quizTopic]=d;
 save();
 if(action==='lookup'){
  if($('guide-state'))$('guide-state').textContent=guideMessage(d);
  const external=$('guide-external');if(external){external.checked=true;external.disabled=true}
  return;
 }
 const root=$('guide-help'),y=root?.getBoundingClientRect?.().top;
 render();
 if(y!=null)window.scrollBy(0,$('guide-help').getBoundingClientRect().top-y);
}
function guideMessage(d){
 return d.first?'Primeiro contato · fica fora do desempenho sem ajuda.':d.used?'Com ajuda · fica fora do desempenho sem ajuda.':'Abrir uma ajuda registra esta tentativa como estudo.';
}
function guideHelp(q){
 if(quizFeedback)return '';
 if(guideLocked())return '<p class="gd-closed">Sem consulta · explicações depois da resposta.</p>';
 const d=guideState(q.id),steps=d.step?guideSteps(q):[],titles=['O que a banca pede','Um exemplo','Como diferenciar','Como eliminar','Aula completa'];
 const button=(action,text,active)=>`<button type="button" aria-pressed="${!!active}" onclick="guideSet('${action}')">${text}</button>`;
 return `<section class="gd-help" id="guide-help" aria-label="Ajuda para entender a questão">
 <div class="gd-actions">${button('translate',d.translated?'Ocultar tradução':'Traduzir questão',d.translated)}
 ${d.step?button('toggle',d.open?'Recolher dicas':'Ver dicas · '+d.step+'/5',d.open):button('next','Preciso de uma dica',false)}
 ${button('first',d.first?'✓ Primeiro contato':'Nunca vi esse conteúdo',d.first)}</div>
 <small id="guide-state" aria-live="polite">${guideMessage(d)}</small>
 ${d.translated?'<div class="gd-plain"><strong>Em outras palavras</strong><p>'+esc(guidePlain(q))+'</p></div>':''}
 ${d.open&&d.step?`<div class="gd-steps">${steps.slice(0,d.step).map((t,i)=>`<div><b>${i+1} / 5 · ${titles[i]}</b><p>${esc(t)}</p></div>`).join('')}
 ${d.step<5?button('next',d.step===4?'Abrir aula completa':'Próxima dica',false):'<small>Tente responder. A correção vem depois da confirmação.</small>'}</div>`:''}
 </section>`;
}

/* A análise usa a ordem apresentada, inclusive quando a sessão rotacionou as alternativas. */
function guideDifference(option,answer){
 const a=option.trim().split(/\s+/),b=answer.trim().split(/\s+/);
 let start=0,end=0,min=Math.min(a.length,b.length);
 while(start<min&&a[start]===b[start])start++;
 while(end<min-start&&a[a.length-1-end]===b[b.length-1-end])end++;
 const part=arr=>arr.slice(start,arr.length-end).join(' ')||arr.join(' ');
 return [part(a),part(b)];
}
function guideWhy(q,i,kit=guideKit(q)){
 const o=q.options[i],key=q.key.charCodeAt(0)-65,correct=q.options[key],reason=guideSource(q);
 const special=guideCase(q)?.why.find(([rule])=>rule.test(guideNorm(o)));
 if(special&&!['furb-39-114','furb-39-115'].includes(guideBase(q)))return {detail:special[1]};
 const fixed=guideSpecificFor(q);
 if(fixed){
  const original=revisionIndex().byId.get(guideBase(q))||q;
  const pos=original.options.indexOf(o);
  if(pos>=0&&fixed[pos+1])return {detail:fixed[pos+1]};
 }
 if(i===key)return {detail:reason||kit.idea};
 const negative=guideNegative(q);
 const [left,right]=guideDifference(o,correct);
 const relative=negative?'O enunciado pede a exceção. Compare os dois trechos':'Diferença para o gabarito';
 const contrast='“'+guideShort(left,118).replace(/[.]$/,'')+'” → “'+guideShort(right,118).replace(/[.]$/,'')+'”.';
 const roman=s=>s.toUpperCase().match(/\b(?:IV|V|III|II|I)\b/g)||[];
 const a=roman(o),b=roman(correct);
 if(a.length&&b.length&&/^[\sIV.,;eEapnsoómtucdrf]+$/i.test(o)){
  const extra=a.filter(x=>!b.includes(x)),missing=b.filter(x=>!a.includes(x));
  if(extra.length||missing.length)return {auto:true,detail:[extra.length?'Inclui '+extra.join(', ')+' fora da combinação pedida.':'',missing.length?'Faltou incluir '+missing.join(', ')+'.':''].join(' ').trim()};
 }
 const truth=s=>s.toUpperCase().match(/\b[VF]\b/g)||[];
 const tf=truth(o),keys=truth(correct);
 if(tf.length>=2&&tf.length===keys.length){
  return {auto:true,detail:'Confira as afirmações que mudam na sequência. '+tf.flatMap((v,j)=>v===keys[j]?[]:[(j+1)+'ª · '+v+' → '+keys[j]]).join(' / ')};
 }
 const numeric=s=>s.match(/-?\d+(?:[.,]\d+)*\s*%?/g)?.map(x=>x.trim())||[];
 const nums=numeric(o),target=numeric(correct);
 if(nums.length===1&&target.length===1&&nums[0]!==target[0]&&o.length<80&&correct.length<80){
  const val=s=>Number(s.replace(/\./g,'').replace(',','.').replace('%',''));
  const delta=val(nums[0])-val(target[0]);
  const same=o.replace(nums[0],'#')===correct.replace(target[0],'#')&&[nums[0],target[0]].every(v=>/^-?\d+(,\d+)?%?$/.test(v))&&nums[0].includes('%')===target[0].includes('%');
  const by=same&&delta&&Number.isFinite(delta)&&!negative?' A diferença é de '+Math.abs(delta).toLocaleString('pt-BR',{maximumFractionDigits:6})+(nums[0].includes('%')?' pontos percentuais':'')+(delta>0?' acima.':' abaixo.'):'';
  return {auto:true,detail:relative+' · '+contrast+by};
 }
 const choice=guideLetter(i);
 const matched=reason.split(/(?<=[.!?])\s+/).find(line=>new RegExp('(?:alternativa|opção|letra) '+choice+'\\b','i').test(line));
 if(matched)return {detail:matched};
 const clean=guideNorm(o),words=guideTokens(o),keyWords=guideTokens(correct);
 const different=new Set([...words].filter(w=>!keyWords.has(w)));
 const specific=Number(q.topic.slice(5))<=35?null:Object.entries(glossary).find(([w])=>clean.replace(/[.,():]/g,' ').split(/\s+/).includes(guideNorm(w))&&!guideNorm(correct).includes(guideNorm(w))&&w.length>=4);
 const limiter=o.match(/\b(?:exclusivamente|somente|apenas|necessariamente|automaticamente|sempre|nunca|qualquer|independentemente|imediatamente|jamais|obrigatoriamente|dispensa|proibido|vedado|todos|nenhum)\b/i);
 let clue='';
 if(limiter&&!guideNorm(correct).includes(guideNorm(limiter[0])))clue='Confira o alcance de “'+limiter[0]+'”. ';
 else if(specific&&q.topic!=='furb-1')clue=specific[0].toUpperCase()+' · '+specific[1]+' ';
 else{
  const [support,score]=guideBest(kit.lines,different);
  if(score>=10&&support.length<=180)clue='Regra para comparar · '+support+' ';
 }
 const keyEvidence=reason.split(/(?<=[.!?])\s+/).filter(x=>x.length>18);
 const [evidence,points]=guideBest(keyEvidence,different);
 if(points>=7&&evidence?.length<=210&&!/alternativa [A-E]\b/.test(evidence))clue=evidence+' ';
 if(!clue)clue=guideGap(q,left,right,negative);
 if(!clue)clue=guideAnchor(reason,o,correct,negative);
 return {auto:true,detail:clue+relative+' · '+contrast};
}
function guideGap(q,left,right,negative){
 const n=Number(q.topic.slice(5)),l=guideNorm(left),r=guideNorm(right);
 if(negative)return 'A questão procura a exceção indicada no fundamento. Esta opção ficou fora dessa exceção. ';
 if(/\bnao\b/.test(l)!==/\bnao\b/.test(r))return 'A negação muda o alcance da afirmação. Veja qual condição a explicação admite ou exclui. ';
 if(/\b(deve|obrigatori[oa])\b/.test(l)&&/\b(pode|facultativ[oa])\b/.test(r))return 'Uma possibilidade foi apresentada como obrigação. ';
 if(/\bpode\b/.test(l)&&/\b(deve|obrigatori[oa])\b/.test(r))return 'A opção trata como facultativo algo que o gabarito exige. ';
 if(n===13){
  if(/-\w{1,5}$/.test(l)&&/-(se|me|te|lhe|nos|vos|lhes)-/.test(r))return 'Confira a posição do pronome em relação à terminação verbal. A forma pedida intercala o pronome no verbo. ';
  if(/^(me|te|se|nos|vos|lhe|lhes)\b/.test(r))return 'O critério aqui é a posição anterior ao verbo. Procure o termo que atrai o pronome. ';
 }
 if(n===16&&left.includes('à')!==right.includes('à'))return 'A grafia muda a indicação de crase. Verifique se o termo anterior pede a preposição e se o seguinte admite o artigo. ';
 if(n===17)return 'A concordância depende do núcleo a que a palavra se liga. Compare as flexões destacadas com o termo que as determina. ';
 if(n===30)return 'Teste um elemento que pertence aos dois conjuntos. Veja se a operação pedida inclui esse elemento e quantas vezes ele deve aparecer. ';
 if(n>=23&&n<=35)return 'Substitua o resultado desta opção nas condições do problema e confira qual relação do cálculo deixa de fechar. ';
 if(n===38){
  const parts={competencia:'quem pode praticar o ato',finalidade:'para que o ato foi praticado',forma:'como a decisão é manifestada',motivo:'quais fatos e fundamentos justificam a decisão',objeto:'qual efeito imediato o ato produz'};
  const a=parts[l.split(/[^a-z]/)[0]],b=parts[r.split(/[^a-z]/)[0]];
  if(a&&b&&a!==b)return 'Esta escolha responde a “'+a+'?”. A situação pergunta “'+b+'?”. ';
 }
 if(n===40&&/pregao|concorrencia|leilao|concurso|dialogo competitivo/.test(l)){
  const modes=[['pregao','bens e serviços comuns'],['concorrencia','obras e outras contratações previstas para a concorrência'],['leilao','venda de bens'],['concurso','seleção de trabalho técnico, científico ou artístico'],['dialogo competitivo','construção de soluções com participantes selecionados nas hipóteses legais']];
  const m=modes.find(([k])=>l.replace(/[.,]/g,'')===k);
  if(m)return 'Essa modalidade está associada a '+m[1]+'. Compare a finalidade com o objeto da questão. ';
 }
 if(n===53&&/classificacao|temporalidade|destinacao|guarda/.test(l+' '+r))return 'Separe a função de organizar documentos da decisão sobre o tempo de guarda e o destino final. ';
 if(n>=71&&/\b(camara|prefeito|presidente|plenario|mesa|vereador)\b/.test(l+' '+r))return 'Veja se o órgão ou agente citado é quem tem a atribuição pedida. Propor, autorizar e executar podem caber a pessoas diferentes. ';
 return '';
}
function guideNoteLines(q,kit){
 const profile=guideCase(q);
 if(profile)return profile.notes;
 const concept=revisionGroupTitle(revisionGroup(q)),lesson=guideSource(q),card=compactFor(q);
 const idea=card?.[1]||lesson.replace(/^A (alternativa|opção) [A-E] está (in)?correta porque /i,'').split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚ])/)[0]||kit.idea;
 const answer=q.options[q.key.charCodeAt(0)-65];
 return [...new Set([concept,guideShort(idea,165),!guideNegative(q)&&answer.length<72&&!guideNorm(idea).includes(guideNorm(answer))?'Neste caso → '+answer:'',guideCue(q),kit.trap].filter(Boolean))].slice(0,5);
}
function guideReview(q,attempt,withCheck=true){
 const profile=guideCase(q),kit=guideKit(q),evidence=guideSource(q);
 const trap=profile?.trap||kit.trap,signal=profile?.cue||guideCue(q);
 const why=q.options.map((o,i)=>guideWhy(q,i,kit));
 const notes=guideNoteLines(q,kit);
 const compare=why.some(w=>w.auto);
 const previous=feedbackLesson(q);
 const resources=previous.match(/<details>[\s\S]*?<\/details>/)?.[0]||'';
 return `<div class="gd-review">
  <div class="gd-heading"><h3>Correção das alternativas</h3><span>Gabarito · ${esc(q.key)}</span></div>
  ${compare?'<p class="gd-rule"><b>Fundamento da questão</b> '+esc(evidence||kit.idea)+'</p>':''}
  ${q.options.map((o,i)=>{
   const l=guideLetter(i),correct=l===q.key,chosen=l===attempt?.choice;
   return `<div class="gd-option ${correct?'gd-good':chosen?'gd-miss':''}"><span>${l}</span><div>
   <small>${correct?'Gabarito':'Descartada'}${chosen?' · Sua escolha':''}${why[i].auto?' · Comparação automática':''}</small>
   <div>${esc(o)}</div><p>${esc(why[i].detail)}</p></div></div>`;
  }).join('')}
  ${resources}
  ${profile?.ref?'<small>'+esc(profile.ref)+'</small>':''}
  <div class="gd-clue"><p><b>${profile?'Pegadinha':'Cuidado neste assunto'}</b> ${esc(trap)}</p><p><b>Como reconhecer</b> ${esc(signal)}</p></div>
  <details class="gd-paper"><summary>O que anotar no caderno?</summary><ul>${notes.map(t=>'<li>'+esc(t)+'</li>').join('')}</ul></details>
  ${withCheck?guideCheckButton(q):''}
 </div>`;
}
function guideMode(q){
 if(q.id!==quizCurrent||guideLocked())return {};
 const d=guideState(q.id);
 return d.first||d.used?{study:d.first?'first':'help',...(d.step?{tips:d.step}:{}),...(d.used?{consulted:true}:{})}:{};
}
function guideLabel(a){
 return a.study==='first'?'Primeiro contato':a.study?'Em aprendizagem':a.guess?'Chute ou consulta':a.ok?'Aprendido · sem ajuda':'Preciso revisar';
}
function guideGrade(q,a){
 const mode=a?.study?'study':a?.ok&&!a?.guess?'ok':'rev';
 const attempts=(s.quizAttempts||[]).filter(x=>(x.reviewGroup||x.topic)===revisionGroup(q));
 const progress=notebookProgress(attempts.map(x=>({...x,bad:!x.ok||!!x.guess})));
 const mastered=progress.safeAfter>=3;
 const label=mastered?'Dominado · 3 dias sem ajuda':guideLabel(a);
 return `<div class="gd-grade" data-grade="${mode}"><b>${esc(label)}</b>${a.study?'<span>Conta para a meta e para a revisão. Fica fora da taxa sem ajuda.</span>':a.ok&&!a.guess&&!mastered?'<span>'+progress.safeAfter+'/3 dias com acerto sem ajuda</span>':''}</div>`;
}
function guideStats(rows){
 const first=rows.filter(a=>a.study==='first').length,help=rows.filter(a=>a.study==='help').length,plain=rows.filter(a=>!a.study);
 const ok=plain.filter(a=>a.ok&&!a.guess).length;
 return {first,help,plain:plain.length,ok};
}
function guideListProgress(rows){
 const x=guideStats(rows);
 return '<p>'+(x.plain?x.ok+'/'+x.plain+' acertos seguros nas tentativas sem ajuda registrada':'Nenhuma tentativa sem ajuda registrada')+(x.first?' · '+x.first+' em primeiro contato':'')+(x.help?' · '+x.help+' com ajuda':'')+'</p>';
}
function guideReport(){
 const list=(s.quizAttempts||[]).filter(a=>a.date===today()),x=guideStats(list);
 const check=list.filter(a=>a.check),mastered=(revisionSnapshot().notebook||[]).filter(r=>!r.needs).length;
 return `<section class="card studio-panel"><h2>Aprendizagem de hoje</h2>
  <div class="gd-stats"><div>Primeiro contato<b>${x.first}</b></div><div>Com ajuda<b>${x.help}</b></div><div>Acertos seguros<b>${x.plain?x.ok+'/'+x.plain:'—'}</b></div><div>Verificação imediata<b>${check.length?check.filter(a=>a.ok&&!a.guess).length+'/'+check.length:'—'}</b></div></div>
  <small>Primeiro contato e ajuda contam para a meta. A taxa considera as demais tentativas e só aceita como seguros os acertos sem chute. Verificações entram uma vez. Assuntos dominados no caderno · ${mastered}.</small></section>`;
}

/* Cada verificação é uma lista independente de uma pergunta. Voltar não reabre a resposta nem troca a lista anterior. */
function guideAddChecks(byId){
 for(const c of guideCases){
  const [stem,options,key,explanation]=c.check,id='verificar-'+c.id;
  byId.set(id,{stem,options,key,explanation,id,n:1,topic:c.topic,reviewGroup:c.topic,source:'Verificação autoral'});
 }
}
function guidePrevious(q){
 return Object.entries(revisionBatches()).reverse().find(([,b])=>b.check?.from===q.id&&b.check.list===quizTopic);
}
function guideCheckButton(q){
 if(guideBatch()?.check)return '';
 const prev=guidePrevious(q),done=prev&&revisionProgress(prev[0]).done;
 const label=prev?done?'Ver resultado da verificação':'Retomar verificação':'Verificar se aprendi';
 return `<div class="gd-test"><button type="button" class="primary" data-question="${esc(q.id)}" onclick="guideStart(this)">${label}</button>
 <small>${prev?'Volte à sua lista depois de conferir.':'Uma questão diferente, sem dicas. A lista atual fica salva.'}</small></div>`;
}
function guidePick(q,snap=revisionSnapshot()){
 const ctx=reviewContext(snap),group=revisionGroup(q),c=guideCase(q);
 const source=guideBase(q),stem=reviewStem(q);
 const clusters=[
  [100,101,107,109,119,120],[102,103,110,112,113,121,122],[104,105,106,108,116,117,118,123,124,125],
  [111,114,115],[126,127,133,134,135,136,137,138,157,159],[128,129,140,142,163],
  [130,146,147,148,149,150,151,152,153,164,165,166],[131,132,141,154,155,156,167,168],
  [139,144,145,161],[143,162],[158,160]
 ];
 const cluster=/^furb-(39|40)-/.test(source)&&clusters.find(ids=>ids.includes(Number(source.split('-').at(-1))));
 const reserved=new Set();
 for(const a of Object.values(s.quizDrafts||{}))if(a.current&&!a.feedback)reserved.add(originalQuestion(a.current));
 if(quizTopic.startsWith('bloco:')||quizTopic==='dia'||isMini(quizTopic))for(const x of quizScope())reserved.add(guideBase(x));
 const viable=x=>x&&x.id!==source&&strategyQuestionOK(x)&&reviewStem(x)!==stem&&!ctx.reserved.has(reviewStem(x))&&!reserved.has(x.id);
 const special=c&&snap.idx.byId.get('verificar-'+c.id);
 const same=snap.idx.byGroup.get(group)||[];
 const candidates=[...new Set([special,...same,...(snap.idx.byTopic.get(q.topic)||[])])].filter(viable);
 if(!candidates.length)return null;
 const comparison=x=>guideTokens(x.stem+' '+guideSource(x)+' '+x.options[x.key.charCodeAt(0)-65]);
 const query=comparison(q);
 const sorted=candidates.map(x=>{
  const profile=guideCase(x),exact=!!c&&profile===c,match=revisionGroup(x)===group;
  const keywords=comparison(x),similarity=guideOverlap(query,keywords)/Math.sqrt(Math.max(1,keywords.size*query.size));
  const neighbor=cluster&&cluster.some(n=>x.id===q.topic+'-'+n);
  const scope=exact||match&&(!c&&group.includes(':')||similarity>=1.8&&(!cluster||neighbor))?0:neighbor?1:match?2:3;
  const seen=ctx.answeredToday.has(reviewStem(x))?2:ctx.known.has(reviewStem(x))?1:0;
  return {x,scope,seen,similarity,bonus:x===special?1:0};
 }).sort((a,b)=>a.scope-b.scope||a.seen-b.seen||b.bonus-a.bonus||b.similarity-a.similarity);
 return sorted[0];
}
function guideStart(button){
 const id=button.dataset.question;
 const q=quizBank.find(x=>x.id===id);
 if(!q||!(s.quizAttempts||[]).some(a=>a.id===id)||guideBatch()?.check)return;
 const prev=guidePrevious(q);
 if(prev){quizSet('revision:'+prev[0]);return}
 const picked=guidePick(q);
 if(!picked){button.nextElementSibling.textContent='Sem outra questão livre deste assunto. As questões de listas em andamento ficam reservadas.';return}
 const {x,scope,seen}=picked;
 const d=today();s.revisionBatches??={};let n=1;while(s.revisionBatches[d+'-'+n])n++;
 const token=d+'-'+n;
 s.revisionBatches[token]={date:d,group:'guide-check',items:[{id:x.id,target:revisionGroup(x)}],
   check:{list:quizTopic,from:q.id,scope,seen:!!seen}};
 if(!save()){delete s.revisionBatches[token];return}
 quizSet('revision:'+token);
}
function guideBack(){
 const ref=guideBatch()?.check;if(!ref)return;
 quizSet(ref.list);
}
function guideQuestion(q,mini){
 const check=guideBatch()?.check;
 const tag=check?'<div class="gd-check"><b>Verificação imediata · '+(check.scope?'Mesmo tema':'Mesmo conceito')+(check.seen?' · Já vista':'')+'</b><button onclick="guideBack()">Voltar à lista</button></div>':
  quizTopic.startsWith('revision:')&&!guideLocked()?'<div class="tag">'+esc(revisionGroupTitle(revisionGroup(q)))+'</div>':'';
 return tag+'<h2 style="margin-top:15px;font-size:19px;letter-spacing:0">'+esc(q.stem)+'</h2>'+guideHelp(q)+(!quizFeedback&&!guideLocked()?cheatForQuiz(q,mini):'');
}
function guideAfter(q){
 const a=(s.quizAttempts||[]).findLast(x=>x.id===q.id)||quizFeedback,check=guideBatch()?.check;
 const before=check&&(s.quizAttempts||[]).findLast(x=>x.id===check.from);
 const proof=check?'<p class="gd-summary">Antes · '+esc(before?guideLabel(before):'Estudo')+'<br>Agora · '+(a.ok&&!a.guess?'Acerto sem ajuda. Repita em outro dia para confirmar a retenção.':a.guess?'Marcada com chute. O assunto volta à revisão.':'O conceito volta à revisão.')+'</p>':'';
 return guideGrade(q,a)+proof+guideReview(q,a,!check)+
  (check?'<button class="primary" onclick="guideBack()">Voltar à questão anterior</button>':
   '<button class="primary" onclick="quizNext()">Próxima questão</button>');
}

// Direcionar cada comparação para a parte da explicação que discute os termos da opção.
function guideAnchor(reason,o,answer,negative){
 const wanted=guideTokens(o),accepted=guideTokens(answer);
 const fragments=reason.split(/(?<=[.;!?])\s+|,\s+(?=(?:pois|porque|mas|embora|enquanto|ou seja)\s)/i)
  .filter(s=>s.length>=20&&!/\b(?:opção|alternativa|letra) [A-E]\b/.test(s));
 const [fragment]=guideBest(fragments,new Set([...wanted,...accepted]));
 if(!fragment)return '';
 const words=fragment.split(/\s+/);
 const anchors=words.filter(w=>{
  const x=guideNorm(w).replace(/[.,;:!?()]/g,'');
  return x.length>=5&&accepted.has(x)&&!wanted.has(x);
 });
 if(anchors.length){
  const anchor=anchors.sort((a,b)=>b.length-a.length)[0].replace(/[.,;:!?()“”’]/g,'');
  return 'A explicação destaca “'+anchor+'”. Confira como essa ideia muda entre as opções. ';
 }
 if(negative)return '';
 const concise=fragment.replace(/[.;]$/,'');
 return concise.length<145?'Critério usado na correção · '+concise+'. ':'';
}
