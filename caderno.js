/* O caderno é uma visão do histórico. Só as anotações e as listas usam armazenamento adicional. */
const notebookConcepts=new Map([
 ['mini-01-4','furb-16:crase-obrigatoria'],
 ['reforco-furb-36-1','furb-36:organizacao-administrativa'],
 ['reforco-furb-38-4','furb-38:requisitos-do-ato'],
 ['mini02-13','furb-39:fontes'],
 ['revq-39-direito-administrativo-1','furb-39:autotutela'],
 ['revq-39-direito-administrativo-2','furb-39:legalidade']
]);
const notebookLabels={critical:'Crítico',attention:'Atenção',unsure:'Inseguro',first:'Primeiro contato',help:'Em aprendizagem',mastered:'Dominado'};
let notebookFilter='active',notebookSubject='';

function notebookInit(){
 Object.assign(revisionLabels,{'furb-39:fontes':'Fontes do Direito Administrativo','furb-39:autotutela':'Autotutela','furb-39:legalidade':'Legalidade e finalidade pública'});
 // Uma segunda situação para os conceitos que só tinham uma pergunta no banco público.
 const variants=[
  ['16:crase-obrigatoria','Complete “O servidor se referiu ___ decisão publicada ontem”.',['a','à','há','as'],'B','Referir-se exige a preposição a. Somada ao artigo a de “a decisão”, ela forma à.'],
  ['16:crase-proibida','Qual alternativa completa “A equipe começou ___ conferir as atas”?',['à','há','a','às'],'C','Conferir é verbo no infinitivo. Não há artigo feminino para formar a crase.'],
  ['16:crase-facultativa','Em “Enviei o processo a minha supervisora”, que outra grafia preserva o sentido e a correção?',['à minha supervisora','há minha supervisora','às minha supervisora','a à minha supervisora'],'A','Antes do possessivo feminino singular que acompanha o substantivo, o artigo pode ser omitido. Com artigo, a + a forma à.'],
  ['17:concordancia-nominal','Complete “Seguem ___ as cópias solicitadas”.',['anexo','anexos','anexa','anexas'],'D','O adjetivo anexo acompanha o gênero e o número de cópias.'],
  ['19:coordenacao','“Todos assinaram a ata, logo a reunião pôde ser encerrada.” Que sentido tem “logo”?',['Oposição','Conclusão','Adição','Alternância'],'B','Nesse contexto, logo liga a conclusão ao fato de todos terem assinado.'],
  ['19:subordinacao','“Ainda que o prazo fosse curto, a equipe concluiu a tarefa.” O trecho inicial expressa qual relação?',['Causa','Finalidade','Concessão','Tempo'],'C','Ainda que introduz um obstáculo que não impediu a conclusão da tarefa.'],
  ['38:atributos-do-ato','A presunção de legitimidade impede que um ato seja contestado?',['Sim, em todos os casos.','Não, pois admite prova em contrário.','Sim, se o ato for escrito.','Não, pois todo ato nasce inválido.'],'B','A presunção é relativa. A validade presumida pode ser contestada.'],
  ['38:anulacao-e-revogacao','Ao rever uma decisão, a autoridade identifica ilegalidade insanável na origem. Como se chama o desfazimento por essa razão?',['Revogação','Delegação','Convalidação','Anulação'],'D','A ilegalidade insanável leva à anulação. A revogação pressupõe ato válido e juízo de conveniência e oportunidade.'],
  ['39:fontes','Uma servidora recorre a um tratado escrito por juristas para interpretar uma norma. Qual fonte ela consultou?',['Doutrina','Costume','Jurisprudência','Decreto'],'A','Estudos de juristas constituem doutrina. A jurisprudência se forma com decisões dos tribunais.'],
  ['39:autotutela','A própria Administração revisa a legalidade de uma decisão que tomou. Qual princípio explica esse controle?',['Publicidade','Especialidade','Autotutela','Continuidade'],'C','A autotutela permite à Administração rever seus próprios atos.'],
  ['39:legalidade','Um diretor cria uma exigência sem fundamento legal para beneficiar um amigo. Que limites ele desrespeita diretamente?',['Celeridade e economia de papel','Legalidade e finalidade pública','Apenas a ordem dos arquivos','Somente a padronização de ofícios'],'B','A conduta precisa de amparo legal e deve atender à finalidade pública.'],
  ['53:arquivamento','O setor consulta o plano de classificação para identificar o código da atividade que originou um documento. Qual operação realiza?',['Eliminação','Digitalização','Classificação','Expedição'],'C','Classificar vincula o documento à função ou atividade prevista no plano.'],
  ['53:temporalidade-e-destinacao','A equipe precisa decidir por quanto tempo manter uma série documental e qual será sua destinação. Onde consulta esses critérios?',['Tabela de temporalidade','Lista telefônica','Organograma','Livro de visitas'],'A','A tabela reúne os prazos de guarda e a destinação de cada série.'],
  ['64:editores-de-texto','O sumário automático ignorou os subtítulos de um relatório. Que ajuste de formatação ajuda a incluí-los?',['Aumentar o zoom','Mudar a cor da página','Alinhar à direita','Aplicar um estilo de título do nível adequado'],'D','Estilos de título indicam a estrutura que o editor usa para gerar o sumário.'],
  ['64:planilhas','Ao copiar a fórmula =B2*$D$1 uma linha para baixo, como ela fica?',['=B2*$D$2','=B3*$D$1','=B3*$D$2','=B2*$D$1'],'B','B2 é relativa e passa a B3. Os dois cifrões mantêm a coluna D e a linha 1 fixas.'],
  ['74','No plano de cargos da Câmara, qual a ordem dos anexos para consultar primeiro os cargos em comissão e depois os efetivos?',['I e II','I e III','II e I','II e III'],'C','Pelo art. 1º da Lei 2.665/2023, o Anexo II reúne os cargos em comissão e o Anexo I, os efetivos.']
 ];
 for(const [code,stem,options,key,explanation] of variants){
  const reviewGroup='furb-'+code,topic=reviewGroup.split(':')[0];
  revisionCatalog.push({id:'caderno-'+code.replace(':','-')+'-1',topic,reviewGroup,n:1,stem,options,key,explanation,source:'Autoral · Caderno de erros'});
 }
 revisionCache=null;
 if(typeof window!=='undefined')window.addEventListener('beforeprint',()=>{
  if(page==='Caderno de erros')notebookPrint(true);
 });
}
function notebookProgress(attempts){
 const problem=attempts.findLast(a=>a.bad),last=attempts.at(-1)?.date;
 const safeDays=new Set();
 let misses=0,cycleErrors=0,guesses=0;
 for(const a of attempts){
  if(a.bad){
   if(safeDays.size>=3)cycleErrors=0;
   safeDays.clear();misses++;
   if(!a.study&&!a.ok)cycleErrors++;
   if(!a.study&&a.guess)guesses++;
  }else safeDays.add(a.date);
 }
 const safeAfter=safeDays.size,needs=!!problem&&safeAfter<3;
 const status=!needs?'mastered':cycleErrors>=2?'critical':problem.study|| (problem.ok?'unsure':'attention');
 // As datas partem da falha mais recente. Uma resposta atrasada nunca gera uma segunda cobrança no mesmo dia.
 let reviewDue;
 if(last){
  if(problem&&safeAfter<=3){
   const target=add(problem.date,[1,3,7,15][safeAfter]);
   reviewDue=target>last?target:add(last,1);
  }else reviewDue=add(last,safeAfter>=3?7:safeAfter===2?3:1);
 }
 return {last,problem,safeAfter,needs,status,reviewDue,miss:misses,guesses,cycleErrors};
}
function notebookLink(){
 return '<button type="button" onclick="go(\'Caderno de erros\')">Caderno de erros</button>';
}
// As letras pertencem à lista que o aluno viu. Para tentativas antigas, recuperar a rotação original.
function notebookAnswers(a,q){
 if(!q?.options?.length)return {choice:a.blank?'Em branco':a.choice||'Sem registro',correct:a.shownKey||'Banco original necessário'};
 const size=q.options.length,base=q.key.charCodeAt(0)-65;
 let shift=0;
 const batch=/^(rev-session|personal|battery)-(\d{4}-\d{2}-\d{2}-(\d+))-/.exec(a.id);
 const coach=/^coach-(cumulative|reinforce|verify)-(\d{4}-\d{2}-\d{2})-/.exec(a.id);
 if(a.shownKey)shift=(base-a.shownKey.charCodeAt(0)+65+size)%size;
 else if(batch){
  const [,type,token,n]=batch;
  const i=type==='rev-session'?revisionBatches()[token]?.items.findIndex(x=>x.id===q.id):
   (type==='personal'?s.baseSimulations:s.errorBatteries)?.[token]?.ids.indexOf(q.id);
  shift=i>=0?(i+(type==='personal'?0:Number(n)))%size:null;
 }else if(coach){
  const [,kind,d]=coach,i=s.coachQueues?.[d+':'+kind]?.indexOf(q.id);
  shift=i>=0?(i+Math.max(0,Math.round((new Date(d+'T12:00:00')-new Date('2026-12-01T12:00:00'))/86400000)))%size:null;
 }
 if(shift===null)return {choice:a.blank?'Em branco':a.choice+' (ordem original indisponível)',correct:q.options[base]};
 const letter=String.fromCharCode(65+(base-shift+size)%size);
 return {choice:a.blank?'Em branco':a.choice?a.choice+' · '+q.options[(a.choice.charCodeAt(0)-65+shift)%size]:'Sem registro',correct:letter+' · '+q.options[base]};
}

const notebookTips={
 '13:proclise':'Circule a palavra atrativa e teste o pronome antes do verbo.',
 '13:enclise':'Se a oração começa pelo verbo, confira primeiro o tempo verbal e teste o pronome depois dele.',
 '13:mesoclise':'Futuro sem atrator? Separe a terminação e encaixe o pronome no meio.',
 '13:colocacao-facultativa':'Procure primeiro o que obrigaria uma posição. Depois teste as duas leituras.',
 '16:crase-proibida':'Antes de verbo falta o artigo. Sem a + a, não há crase.',
 '16:crase-facultativa':'Experimente retirar o artigo. Se ele for opcional e houver preposição a, a crase também pode ser.',
 '17:concordancia-nominal':'Sublinhe o substantivo e transfira seu gênero e seu número ao adjetivo.',
 '17:concordancia-verbal':'Antes de escolher o verbo, ache o núcleo do sujeito.',
 '19:coordenacao':'Troque a conjunção por outra de mesmo valor. Por exemplo, teste “portanto” para conclusão.',
 '19:subordinacao':'Troque a conjunção por “porque”, “embora” ou “se” e veja qual sentido se mantém.',
 '36:principios-administrativos':'LIMPE lembra legalidade, impessoalidade, moralidade, publicidade e eficiência.',
 '38:anulacao-e-revogacao':'Pergunte se o ato já nasceu ilegal ou se deixou de ser conveniente.',
 '38:atributos-do-ato':'“Até prova em contrário” é a pista para presunção relativa.',
 '39:fontes':'Estudiosos escrevem doutrina. Tribunais formam jurisprudência.',
 '39:autotutela':'O prefixo “auto” indica quem revisa o ato. É a própria Administração.',
 '39:legalidade':'Faça duas perguntas. A lei permite? A quem serve a decisão?',
 '42:tratamento-e-fechos':'Identifique quem envia e quem recebe antes de escolher o fecho.',
 '52:autuacao-e-tramitacao':'Autuar forma o processo. Tramitar movimenta o processo.',
 '53:temporalidade-e-destinacao':'Prazo e destino vão juntos na tabela de temporalidade.',
 '64:planilhas':'O cifrão prende o que vem logo depois dele, coluna ou linha.',
 '64:editores-de-texto':'Para automatizar o sumário, pense em níveis de título.',
 1:'Localize a frase que prova a resposta e risque o que a alternativa acrescentou por conta própria.',
 2:'Pergunte quem escreve, para quem e com qual objetivo.',
 3:'História, descrição ou defesa de uma ideia? Procure a finalidade predominante.',
 4:'Ache o foco da mensagem. Quem fala, quem recebe ou o assunto?',
 5:'Compare o sentido literal com o efeito que a frase produz.',
 6:'Volte uma frase e substitua o pronome pelo termo retomado.',
 7:'Procure uma palavra da mesma família para testar a grafia.',
 8:'Marque sujeito e verbo antes de escolher onde cabe a vírgula.',
 9:'Encontre a sílaba tônica e só depois confira a terminação.',
 10:'Isole o radical e veja o que foi acrescentado antes ou depois.',
 11:'Veja se a palavra nomeia, caracteriza, determina ou substitui o nome.',
 12:'Localize o verbo e identifique o que modifica ou liga os termos.',
 14:'Pergunte qual complemento a palavra pede e se exige preposição.',
 15:'Separe o momento da ação do grau de certeza de quem fala.',
 18:'Conte os núcleos verbais e procure o sujeito de cada oração.',
 20:'Tente ler literalmente. Se o contexto pedir uma imagem, investigue a conotação.',
 21:'Substitua o termo dentro da frase e confira se o sentido permanece.',
 22:'Teste “por qual motivo” na pergunta e “pois” na explicação.',
 23:'Desenhe a situação e escreva a unidade junto de cada número.',
 24:'Resolva primeiro os parênteses. Confira os sinais antes de somar.',
 25:'Escreva as duas razões na mesma ordem de grandezas.',
 26:'Some as partes da razão antes de calcular quanto vale uma parte.',
 27:'Se uma grandeza dobrar, a outra dobra ou cai pela metade?',
 29:'Conte as possibilidades antes de separar os casos favoráveis.',
 31:'Converta tudo para a mesma unidade antes de comparar.',
 32:'Teste diferenças e depois razões entre termos vizinhos.',
 33:'Procure um caso que torne as premissas verdadeiras e a conclusão falsa.',
 34:'Leia título, unidade e escala antes de comparar as barras.',
 35:'Separe dados, operação e o que a questão pede.',
 37:'Identifique o agente, a ação e quem recebe a ordem ou sanção.',
 39:'Separe a fonte da regra, a autoridade e o objetivo da decisão.',
 40:'Primeiro identifique a fase da contratação. Depois procure quem age nela.',
 41:'Separe a necessidade da compra da escolha do fornecedor.',
 42:'Leia a frase como destinatário. O pedido ficou claro e direto?',
 43:'Confira destinatário, assunto, texto e fecho nessa ordem.',
 44:'Siga o documento desde a entrada até a confirmação do envio.',
 45:'Procure o interesse público e identifique eventuais favorecimentos.',
 46:'Diferencie escutar o problema de concordar com a pessoa.',
 47:'Separe previsão de receita e fixação de despesa.',
 48:'Identifique o que entrou, o que saiu e o que ficou a pagar.',
 49:'Empenhar, liquidar, pagar. Primeiro compromete, depois confere e por fim paga.',
 50:'Pense em definir metas, distribuir recursos, conduzir a equipe e conferir resultados.',
 51:'Quem pediu? Qual é o prazo? Onde fica o registro?',
 53:'Plano de classificação para organizar. Tabela de temporalidade para prazos e destino.',
 54:'Numere as etapas antes de julgar a ordem apresentada.',
 55:'Saldo final é saldo inicial mais entradas menos saídas.',
 56:'Compare o bem encontrado com o registro de patrimônio.',
 57:'Separe os dados cadastrais das mudanças que afetam a folha.',
 58:'Procure o critério usado para agrupar pessoas e atividades.',
 59:'Organograma mostra estrutura. Fluxograma mostra sequência.',
 60:'Rastreie entrada de dados, processamento e informação produzida.',
 61:'Ouça, confirme o pedido e indique o próximo passo.',
 62:'Identifique destinatário, canal e registro do encaminhamento.',
 63:'Procure o número do protocolo e o histórico das movimentações.',
 64:'Diferencie formatação visual de uma função que altera o comportamento do documento.',
 65:'Confira quem deve receber a mensagem e quem pode ver os demais destinatários.',
 66:'Associe a ferramenta à ação exata pedida no enunciado.',
 67:'Pense em quem acessa, o que pode mudar e quando o serviço precisa estar disponível.',
 68:'Marque o dado pessoal, a finalidade e quem realiza o tratamento.',
 69:'Siga o sinal desde a entrada até a saída e confira as conexões.',
 70:'Identifique a tarefa administrativa e qual registro comprova sua execução.',
 71:'Grife quem tem a competência. Município, Câmara e prefeito têm funções distintas.',
 72:'Separe ingresso no cargo, exercício, direitos e saída.',
 73:'Identifique quem decide, em qual etapa e com qual quórum.',
 74:'Faça duas colunas, uma para efetivos e outra para cargos em comissão.'
};
function notebookTip(r,q){
 const code=r.key.replace(/^furb-/,''),n=code.split(':')[0];
 if(notebookTips[code])return notebookTips[code];
 const stem=revisionNormalize(q.stem);
 if(+n>=71&&/prazo|dias|meses|horas/.test(stem))return macetes.find(m=>m[0].includes('prazos'))[1];
 if(+n>=71&&/quorum|maioria/.test(stem))return macetes.find(m=>m[0].includes('quóruns'))[1];
 return macetes.find(m=>m[2]===r.topic&&+n<71)?.[1]||notebookTips[n]||'Cubra o gabarito e explique qual palavra do enunciado decide a resposta.';
}
function notebookResult(a){
 if(a.study)return guideLabel(a)+(a.ok?' · acertou':' · errou');
 return a.blank?'Em branco':!a.ok?(a.guess?'Erro com chute':'Erro'):a.guess?'Acerto com chute ou consulta':'Acerto sem chute';
}
function notebookSave(field){
 const key=field.dataset.concept;
 s.notebookNotes??={};
 if(field.value.trim())s.notebookNotes[key]=field.value.trim();
 else delete s.notebookNotes[key];
 if(save())field.nextElementSibling.textContent='Anotação salva';
}
function notebookCorrection(r,a,idx){
 const q=idx.byId.get(a.baseQuestion)||quizBank.find(x=>x.id===a.baseQuestion);
 const {choice,correct}=notebookAnswers(a,q);
 const reason=examReasons[a.errorKind]?.label;
 const intro='<small>'+fmt(a.date)+' · '+notebookResult(a)+(reason?' · '+esc(reason):'')+'</small>';
 if(!q)return intro+'<p>Questão '+esc(a.baseQuestion)+' · '+esc(choice)+'. Importe o banco original em Cobertura para ver a correção.</p>';
 const lesson=teachingExplanations[q.id]||q.explanation||compactFor(q)?.[1]||'Compare o termo central da resposta correta com o comando da questão.';
 return `${intro}
  <p class="nb-stem">${esc(q.stem)}</p>
  <div class="nb-answers"><p><b>Minha resposta</b>${esc(choice)}</p><p><b>Gabarito</b>${esc(correct)}</p></div>
  <p><b>Explicação</b> ${esc(lesson)}</p>
  <p class="nb-tip"><b>Macete</b> ${esc(notebookTip(r,q))}</p>`;
}
function notebookRows(snap){
 const groups=snap.notebook.filter(r=>!notebookSubject||r.subject===notebookSubject);
 const order=Object.keys(notebookLabels);
 const rows=groups.filter(r=>notebookFilter==='all'||(notebookFilter==='active'?r.needs:r.status===notebookFilter))
  .sort((a,b)=>order.indexOf(a.status)-order.indexOf(b.status)||b.problem.date.localeCompare(a.problem.date)||b.miss-a.miss);
 return {groups,rows};
}
function notebookCard(r,idx,printing=false){
 const misses=r.attempts.filter(a=>a.bad).reverse(),note=s.notebookNotes?.[r.key]||'';
 const progress=Math.min(3,r.safeAfter),errors=misses.filter(a=>!a.study&&!a.ok).length,studying=misses.filter(a=>a.study).length;
 const due=!r.needs?'Arquivado':!r.eligible?'Fora da fila':r.reviewDue===today()?'Revisar hoje':r.reviewDue<today()?'Atrasado desde '+fmt(r.reviewDue):'Revisar em '+fmt(r.reviewDue);
 const label=notebookLabels[r.status];
 const heading=`<div class="nb-title"><small>${esc(r.subject)}</small><strong>${esc(r.title)}</strong></div>
  <div class="nb-summary"><span class="nb-status">${label}</span><span>${errors} ${errors===1?'erro':'erros'} · ${r.guesses} ${r.guesses===1?'chute':'chutes'}${studying?' · '+studying+' em estudo':''}</span></div>
  <div class="nb-progress"><span>${due}</span><span>${progress}/3 dias sem chute</span><progress value="${progress}" max="3" aria-label="Dias com acerto sem chute"></progress></div>`;
 const history=r.attempts.slice(r.attempts.findIndex(a=>a.bad)).map(a=>`<span class="${a.bad?'nb-bad':''}">${fmt(a.date)} · ${notebookResult(a)}</span>`).join('');
 const corrections=misses.map(a=>'<section class="nb-correction">'+notebookCorrection(r,a,idx)+'</section>');
 if(printing)return '<article>'+heading+(note?'<p><b>Por que errei?</b> '+esc(note)+'</p>':'')+corrections.join('')+'<div class="nb-history">'+history+'</div></article>';
 return `<details class="card nb-card" data-state="${r.status}">
  <summary>${heading}</summary>
  <div class="nb-body">
   ${corrections[0]}
   <label>O que preciso lembrar?<textarea rows="2" maxlength="600" placeholder="Anote o que te confundiu neste assunto…" data-concept="${esc(r.key)}" onchange="notebookSave(this)">${esc(note)}</textarea><small aria-live="polite">Salva ao sair do campo</small></label>
   <h3>Histórico do assunto</h3><div class="nb-history">${history}</div>
   ${misses.length>1?'<details class="nb-older"><summary>Ver correções anteriores ('+(misses.length-1)+')</summary>'+corrections.slice(1).join('')+'</details>':''}
  </div>
 </details>`;
}
function notebookManual(printing=false){
 const notes=(s.errors||[]).map((e,i)=>({e,i})).filter(({e})=>!notebookSubject||topic(e.topic)?.subject===notebookSubject);
 const items=notes.map(({e,i})=>`<div class="item"><small>${e.date?fmt(e.date)+' · ':''}${esc(e.kind)} · ${esc(topic(e.topic)?.name||'')}</small><p>${esc(e.text)}</p><p>${esc(e.fix)}</p>${printing?'':'<button onclick="notebookDelete('+i+')">Excluir anotação</button>'}</div>`).join('');
 if(printing)return items?'<h2>Anotações e classificações</h2>'+items:'';
 return `<details class="card nb-manual"><summary>Anotações e classificações (${notes.length})</summary>
  <form onsubmit="addError(event)"><label>Assunto<select id="errtopic">${opts()}</select></label>
   <label>Motivo<select id="errkind"><option>Conteúdo</option><option>Interpretação</option><option>Desatenção</option></select></label>
   <textarea id="errtext" required placeholder="O que errei e por quê?"></textarea><textarea id="errfix" placeholder="Correção e como evitar"></textarea>
   <button class="primary">Registrar erro</button></form>${items}</details>`;
}
function notebookDelete(i){
 if(!s.errors[i]||!confirm('Excluir esta anotação? As respostas continuarão no histórico.'))return;
 s.errors.splice(i,1);update();
}
function notebookPrint(preview=false){
 const snap=revisionSnapshot(),{rows}=notebookRows(snap),out=$('nb-print');
 const filter=notebookLabels[notebookFilter]||(notebookFilter==='active'?'Em revisão':'Todos');
 out.innerHTML='<h1>Caderno de erros</h1><p>'+fmt(today())+' · '+esc(notebookSubject||'Todas as matérias')+' · '+filter+'</p>'+
  rows.map(r=>notebookCard(r,snap.idx,true)).join('')+notebookManual(true);
 if(!preview)window.print();
}
function notebookPractice(snap,daily){
 const pending=revisionExisting('notebook'),day=daily.token;
 const queued=day?revisionBatches()[day].items.filter(x=>!(s.quizAttempts||[]).some(a=>a.id===revisionCopyId(day,x.id))):revisionSelection('day',snap);
 const weak=new Set(snap.rows.filter(r=>r.needs).map(r=>r.key));
 const onList=queued.some(x=>weak.has(x.target));
 const available=pending||(!onList&&weak.size&&revisionSelection('notebook',snap).length);
 const info=daily.total?'Revisão de hoje · '+daily.done+'/'+daily.total:'Revisão de hoje em dia';
 const action=onList?revisionButton('day','Refazer meus erros'):available?revisionButton('notebook',pending?'Continuar meus erros':'Refazer meus erros'):'';
 const text=onList?'Abre a revisão diária de até '+reviewLimit()+' questões. Erros e chutes já estão incluídos.':
  available?'Treino opcional. O progresso da revisão de hoje fica como está.':
  weak.size?'As questões estão reservadas em outras listas ou dependem do banco original.':'Sem erros pendentes na fila de revisão.';
 return `<section class="card nb-practice"><div><h2>${info}</h2><p>${text}</p></div>
  <div class="nb-actions">${action}${onList&&pending?revisionButton('notebook','Continuar treino opcional','secondary'):''}${!onList&&daily.done<daily.total?revisionButton('day',day?'Continuar revisão':'Revisão de hoje','secondary'):''}
  <button onclick="notebookPrint()">Imprimir caderno de erros</button></div></section>`;
}
function notebookPanel(){
 const snap=revisionSnapshot(),daily=revisionDailyStatus(snap);
 const subjects=[...new Set([...snap.notebook.map(r=>r.subject),...s.errors.map(e=>topic(e.topic)?.subject)].filter(Boolean))].sort();
 if(!subjects.includes(notebookSubject))notebookSubject='';
 const {groups,rows}=notebookRows(snap);
 const filters={active:'Em revisão',...notebookLabels,all:'Todos'};
 const tabs=Object.entries(filters).map(([k,label])=>{
  const n=groups.filter(r=>k==='all'||(k==='active'?r.needs:r.status===k)).length;
  return `<button data-state="${k}" aria-pressed="${notebookFilter===k}" onclick="notebookFilter=this.dataset.state;render()">${label} <b>${n}</b></button>`;
 }).join('');
 const empty=!snap.notebook.length?'Quando você errar, deixar em branco ou marcar um chute, a correção aparecerá aqui.':'Nenhum assunto neste filtro.';
 return `<div id="nb-screen" class="rv-page">
  <div class="studio-heading-date">${fmt(today())}</div><h1>Caderno de erros</h1>
  ${notebookPractice(snap,daily)}
  <div class="rv-between rv-filter"><h2>Assuntos</h2><label>Matéria <select onchange="notebookSubject=this.value;render()"><option value="">Todas</option>${subjects.map(name=>`<option ${notebookSubject===name?'selected':''}>${esc(name)}</option>`).join('')}</select></label></div>
  <div class="nb-tabs" role="group" aria-label="Filtrar assuntos">${tabs}</div>
  <details class="nb-help"><summary>Como funciona a revisão?</summary>
   <p>Primeiro contato e respostas com ajuda voltam para revisão sem pesar como erro no desempenho. Um erro sem ajuda coloca o assunto em Atenção. Dois erros no mesmo ciclo tornam o assunto Crítico. Um acerto com chute ou consulta fica Inseguro, salvo se o assunto já estiver crítico.</p>
   <p>Revisões previstas para 1, 3 e 7 dias após a última falha. Três acertos seguidos sem chute em dias diferentes arquivam o assunto em Dominado. Há uma revisão de manutenção no 15º dia. Um novo erro ou chute reinicia a sequência.</p>
   <p>Abra um assunto para ver a resposta e anotar o que te confundiu. O treino prioriza enunciados inéditos do mesmo assunto. Se acabarem, usa questões anteriores. Os filtros valem para a leitura e a impressão. O treino considera todas as matérias.</p>
  </details>
  ${rows.map(r=>notebookCard(r,snap.idx)).join('')||'<p class="card">'+empty+'</p>'}
  ${notebookManual()}
 </div><div id="nb-print"></div>`;
}
