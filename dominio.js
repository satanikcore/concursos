/* Roteiros de domínio: camada não destrutiva sobre os tópicos, resumos e banco existentes. */
const dominioLabels={esp:'Específicos',leg:'Legislação',pt:'Português',rlm:'Raciocínio lógico'};
const dominioGroups=['esp','leg','pt','rlm'];
// Índices (a partir de zero) do segundo passe. P1 é o núcleo de aprendizagem, não incidência estatística.
const dominioP2={
 1:[],2:[1],3:[2],4:[2],5:[2],6:[2],7:[1],8:[1],9:[2],10:[0],11:[3],12:[1],13:[],14:[2],15:[2],16:[2],17:[2],18:[2],19:[1],20:[2],21:[1],22:[],
 23:[2],24:[1],25:[1],26:[],27:[1],28:[0],29:[1],30:[2],31:[0,4],32:[2,3],33:[3],34:[2],35:[2],
 36:[],37:[2],38:[2],39:[1],40:[],41:[1],42:[3,4],43:[0],44:[1,3,4],45:[0,4],46:[3,4],47:[0],48:[2,4,5,6],49:[],50:[1],51:[1],52:[],53:[],54:[2],55:[1],56:[],57:[2,3,5,6],58:[2],59:[2],60:[3,4,5],61:[1],62:[2],63:[3],64:[1],65:[1,2],66:[3],67:[2],68:[1,3],69:[0,1,3,4],70:[3,5],
 71:[3],72:[],73:[5],74:[2,5,6]
};
// Palavras-chave adicionais para diferenciar subtópicos (não são gabaritos).
const dominioAliases={
 1:['explicito|literal|segundo o texto|compreensao','ideia central|intencao|tema|finalidade','inferencia|infere|inferir|pressuposto|subentendido|implicito'],
 2:['genero|finalidade|noticia|cronica','suporte|adequacao|contexto','edital|oficio|funcao social'],
 3:['narracao|descricao|dissertacao|injuncao|argumentacao|exposicao','tipo textual|genero textual','oficio|email|noticia|cronica'],
 4:['emissor|receptor|codigo|canal|mensagem|contexto','referencial|emotiva|conativa|fatica','metalinguistica|poetica'],
 5:['metafora|metonimia|comparacao','ironia|hiperbole|eufemismo|antitese','elipse|zeugma|pleonasmo'],
 6:['referencial|referente|pronome|retomada','conector|conjuncao|sequencial|operador','substituicao|reiteração|repeticao|sinonimo'],
 7:['grafia|ortografia|letra','trema|alfabeto','hifen|prefixo'],
 8:['virgula|vocativo|aposto|adjunto','ponto e virgula|dois pontos|ponto final','sentido|ambiguidade|mudanca de pontuacao'],
 9:['oxitona|paroxitona|proparoxitona','monossilabo','ditongo|hiato|acordo ortografico'],
 10:['radical|afixo|vogal tematica','derivacao|prefixal|sufixal|parassintetica|regressiva|impropria','composicao|justaposicao|aglutinacao'],
 11:['substantivo|artigo|genero|flexao','adjetivo|comparativo|superlativo','pronome|tratamento','numeral|ordinal|cardinal'],
 12:['verbo|conjugacao|voz verbal','adverbio|circunstancia','preposicao|regencia','conjuncao|conectivo|interjeicao'],
 13:['proclise|atrativa|atracao|negacao','enclise|inicio de frase|depois do verbo','mesoclise|futuro do presente|futuro do preterito'],
 14:['regente|regido|transitividade','assistir|visar|aspirar|preferir|regencia verbal','regencia nominal|substantivo|adjetivo'],
 15:['modo verbal|indicativo|subjuntivo|imperativo','correlacao verbal|tempo verbal','infinitivo|gerundio|participio'],
 16:['crase|fusao|artigo feminino','locucao|obrigatoria|proibida','facultativa|possessivo|nome proprio|ate'],
 17:['sujeito|concordancia verbal','haver|fazer|impessoal','concordancia nominal|adjetivo'],
 18:['sujeito|predicado','objeto direto|objeto indireto|complemento nominal|agente da passiva','adjunto|aposto|vocativo'],
 19:['coordenada|aditiva|adversativa|alternativa|conclusiva','substantiva|conjuncao integrante','adverbial|causal|concessiva|condicional|temporal'],
 20:['denotativo|literal','conotativo|figurado','literario|publicitario|jornalistico'],
 21:['sinonimo|antonimo','hiperonimo|hiponimo','homonimo|paronimo'],
 22:['por que|pelo qual|interrogativa','porque|causa|explicacao','porque|por quê|porquê|substantivado|motivo'],
 23:['contagem|possibilidades','raciocinio|enunciado','equacao|incognita'],
 24:['sinais|negativo|positivo','potencia|raiz|radiciacao','expressao numerica|parenteses','adicao|subtracao|multiplicacao|divisao'],
 25:['razao|proporcao','velocidade|densidade|escala','produto dos extremos|produto dos meios','diretamente|inversamente'],
 26:['partes proporcionais|proporcionalmente','partilha|sociedade|dividir'],
 27:['regra de tres simples','regra de tres composta','direta|inversa|grandeza'],
 28:['fracao|decimal|por cento','percentual|porcentagem','aumento|desconto','variacao percentual|crescimento'],
 29:['principio fundamental|contagem','fatorial','espaco amostral|evento','probabilidade|favoraveis'],
 30:['uniao|pelo menos','intersecao|ambos|simultaneamente','diferenca|complementar|somente','diagrama|venn|conjuntos'],
 31:['sistema internacional|unidade de medida','converter|conversao|quilometro|centimetro','horas|minutos|segundos','area|quadrado|triangulo|circulo','volume|cubo|cilindro'],
 32:['progressao|aditivo|multiplicativo','alternada|recorrente','alfabetica|letra','rotacao|figura|visual'],
 33:['proposicao|sentenca aberta','conectivo|tabela verdade|condicional|bicondicional','negacao|de morgan','modus ponens|modus tollens|inferencia'],
 34:['tabela|linha|coluna','grafico|barras|setores|pizza','tendencia|conclusao|comparacao'],
 35:['algebrica|equacao','idade|compra|quantidade','suposicao|verdadeiro ou falso','contradicao|exclusao'],
 36:['limpe|legalidade|impessoalidade|moralidade|publicidade|eficiencia','administracao direta|orgaos|hierarquia','autarquia|fundacao|empresa publica|economia mista|indireta','desconcentracao|descentralizacao'],
 37:['vinculado|discricionario|merito','hierarquico|delegacao|avocacao|subordinacao','disciplinar|sancao|infracao funcional','poder de policia|coercibilidade|autoexecutoriedade'],
 38:['competencia|finalidade|forma|motivo|objeto|elementos|requisitos','atributo|presuncao|imperatividade|autoexecutoriedade|tipicidade','especies|normativo|ordinatorio|negocial|enunciativo|punitivo','anulacao|revogacao|convalidacao|extincao|ilegalidade|oportunidade'],
 39:['conceito|objeto|abrangencia|sentido subjetivo|sentido objetivo','fonte|doutrina|jurisprudencia|costume','supremacia|indisponibilidade|regime juridico|lindb'],
 40:['licitacao|finalidade|objetivo|obrigatoriedade|fases|julgamento|habilitacao','modalidade|pregao|concorrencia|concurso|leilao|dialogo competitivo','dispensa|inexigibilidade|contratacao direta','contrato|clausula|exorbitante|fiscalizacao|alteracao unilateral'],
 41:['compras|principios|14133','planejamento|dfd|demanda|termo de referencia|pesquisa de precos','ciclo|aquisicao|distribuicao'],
 42:['clareza|concisao|impessoalidade|formalidade|precisao','tratamento|vocativo|excelencia|senhoria','padrao oficio|oficio','interna|externa','linguagem|norma culta'],
 43:['margem|fonte|espacamento','cabecalho|local|data|assunto','fecho|atenciosamente|respeitosamente','oficio|expediente','ata|lavratura'],
 44:['protocolo|registro|tramitacao','expedicao|correspondencia|recebimento','tres idades|corrente|intermediario|permanente','sei|sistema informatizado','digitalizacao|10278|documento digitalizado'],
 45:['etica|moral|valor','limpe|principio','urbanidade|assiduidade|pontualidade|dever','proibicao|conduta vedada','conflito de interesse|informacao privilegiada','sigilo|confidencialidade'],
 46:['interpessoal|empatia','equipe|cooperacao','assertiva|mediacao','hierarquia|colega','inteligencia emocional|conflito'],
 47:['orcamento|natureza juridica','unidade|universalidade|anualidade|exclusividade|principios orcamentarios','ppa|ldo|loa|plano plurianual|diretrizes|orcamentaria anual','ciclo|elaboracao|aprovacao|execucao|controle'],
 48:['contabilidade publica|campo de aplicacao','regime orcamentario|regime patrimonial|competencia|caixa','pcasp|plano de contas','balanco orcamentario|previsao|fixacao','balanco financeiro|extraorcamentario','balanco patrimonial|ativo|passivo','dvp|variacao patrimonial'],
 49:['despesa|classificacao funcional|programatica|natureza','empenho|ordinario|estimativo|global','liquidacao|credor','pagamento|quitacao'],
 50:['podc|planejamento|organizacao|direcao|controle|funcoes administrativas','estrategico|tatico|operacional','monitoramento|desempenho|acao corretiva'],
 51:['suporte|assessoria|chefia','agenda|reuniao|compromisso','localizacao|prestacao de informacao|documento'],
 52:['protocolo|recebimento|registro|expedicao','autuacao|classificacao|processo eletronico','tramitacao|despacho|encaminhamento'],
 53:['tres idades|ciclo vital|corrente|intermediario|permanente','alfabetico|numerico|cronologico|geografico|metodo|arquivamento','guarda|conservacao|eliminacao|preservacao','temporalidade|destinacao|ttdd|avaliacao documental'],
 54:['processo administrativo|principios|finalidade','instauracao|instrucao|decisao|recurso','fluxograma|otimizacao|rotina'],
 55:['almoxarifado|armazenagem|conservacao','peps|custo medio|estoque','abc|criticidade|curva'],
 56:['bem movel|imovel|intangivel','tombamento|carga patrimonial','inventario|levantamento fisico'],
 57:['registro funcional|cadastro','prontuario|documentacao','averbacao|tempo de servico','atualizacao|dados cadastrais','sigilo|acesso|guarda','folha de pagamento|beneficios','empenho|liquidacao|pagamento'],
 58:['formal|informal','departamentalizacao|funcional|geografica|clientes|produtos|processos','organização e metodos|o&m'],
 59:['organograma|hierarquia','fluxograma|simbologia|simbolo','fichario|ordenacao'],
 60:['dado|informacao|conhecimento','spt|transacao|operacional','sig|sad|gerencial|decisao','sae|executivo|estrategico','integracao|fluxo','gestao municipal'],
 61:['atendimento|cidadao|excelencia','verbal|nao verbal|etiqueta','triagem|identificacao|encaminhamento'],
 62:['ascendente|descendente|lateral|canal','barreira|ruido','demanda|recebimento|encaminhamento'],
 63:['area de trabalho|barra de tarefas|menu iniciar','explorador|pasta|arquivo|windows','ged|workflow|gestao eletronica','documentos digitais|arquivamento|tramitacao'],
 64:['word|fonte|paragrafo|estilo','margem|orientacao|coluna|pagina','excel|celula|planilha|pasta de trabalho|intervalo','formula|soma|media|maximo|minimo|cont.valores'],
 65:['email|cc|cco|copia oculta','google agenda|evento|lembrete','teams|chat|reuniao|canal','onedrive|compartilhamento|permissao'],
 66:['ocr|digitalizacao|copia|impressao','navegador|edge|chrome|firefox|favorito|historico','busca|pesquisa|filtro|operador','web|desktop|mobile'],
 67:['confidencialidade|integridade|disponibilidade','malware|virus|worm|trojan|ransomware|spyware','senha|comprimento|complexidade','dados sensiveis|confidencialidade|cidadao'],
 68:['lgpd|13709|dados pessoais|tratamento|consentimento','assinatura digital|certificacao|icp brasil','backup|incremental|diferencial','vazamento|prevencao'],
 69:['som|gravacao|audio|sessao','projetor|apresentacao','impressora|scanner|copiadora','manutencao preventiva|periferico','conservacao|maquina de escritorio'],
 70:['gestao documental|protocolo|registro|arquivamento','agenda|prazo administrativo','redacao oficial|oficio|requerimento|indicacao','atendimento|autoridade','proposicao|prazo regimental','sessao plenaria|comissao','arquivo legislativo|gestao documental','etica|sigilo']
};
let dominioSelected='',dominioGroup='esp',dominioOnlyPending=false;
const dominioStop=new Set('de da do das dos e em no na nos nas para por que com uma um as os o a ao aos como sua suas seu seus sobre entre contra principais principal conceitos conceito regras regra geral gerais tipos tipo identificacao aplicacao procedimentos procedimento definicao finalidade pratica praticos praticas uso emprego classificacao classificacoes diferenca diferencas exemplo exemplos tecnica tecnicas basico basicos basica aplicados aplicadas analise organizacao funcionamento no ambito sao francisco sul municipio municipal camara'.split(' '));
function dominioNorm(value){return String(value||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,' ').trim()}
function dominioRows(id){
 const idx=theoryIndex[id],num=Number(id.replace('furb-',''));
 if(!idx)return [];
 return idx.sections.map((row,i)=>{
   const alias=(dominioAliases[num]?.[i]||'').split('|').map(dominioNorm).filter(Boolean);
   const tokens=dominioNorm(row[1]).split(' ').filter(t=>t.length>=4&&!dominioStop.has(t));
   const terms=[...new Set([...alias,...tokens])];
   return {id:row[0],name:row[1],start:row[2],end:row[3],priority:(dominioP2[num]||[]).includes(i)?2:1,alias,terms,index:i}
 });
}
function dominioScore(text,row,strict=false){
 const s=' '+dominioNorm(text)+' ';
 if(!s.trim())return 0;
 let score=0;
 for(const term of row.alias)if(s.includes(' '+term+' '))score+=term.includes(' ')?5:3;
 for(const term of row.terms)if(!row.alias.includes(term)&&(s.includes(' '+term+' ')||term.length>=5&&s.includes(' '+term.slice(0,-1))))score++;
 return score;
}
function dominioBest(text,rows,min=2){
 const a=rows.map(r=>({id:r.id,score:dominioScore(text,r)})).sort((x,y)=>y.score-x.score);
 return a[0]?.score>=min&&(!a[1]||a[0].score>a[1].score)?a[0].id:null;
}
function dominioClassify(q,rows){
 const g=String(revisionGroup(q)||''),explicit=g.match(/^furb-\d+:(\d+)$/);
 if(explicit){const row=rows.find(r=>r.id.replace(/\./g,'')===explicit[1]);if(row)return row.id}
 const direct=String(q.originalId||q.id).match(/^leg(\d{3})-aut-/);
 if(direct){const row=rows.find(r=>r.id.replace(/\./g,'')===direct[1]);if(row)return row.id}
 if(splitGroup(q.topic)==='leg')return null;
 return dominioBest(q.stem,rows,2)||dominioBest([q.stem,...(q.options||[])].join(' '),rows,4);
}
function dominioBuckets(id){
 const rows=dominioRows(id),pool=strategyPool(id),buckets=new Map(rows.map(r=>[r.id,[]]));buckets.set('',[]);
 for(const q of pool){let key=dominioClassify(q,rows)||'';(buckets.get(key)||buckets.get('')).push(q)}
 return {rows,pool,buckets};
}
function dominioChecked(id,key){return !!s.dominioChecks?.[id]?.[key]}
function dominioSet(id,key,checked){
 if(!theoryIndex[id]||!dominioRows(id).some(r=>r.id===key))return;
 s.dominioChecks??={};s.dominioChecks[id]??={};
 if(checked)s.dominioChecks[id][key]=today();else delete s.dominioChecks[id][key];
 update();
}
function dominioOpen(id=''){
 if(!theoryIndex[id]||!topic(id)){const current=strategyNext()?.id;id=current&&topic(current)?current:s.topics.find(t=>theoryIndex[t.id]&&splitGroup(t.id)==='esp')?.id||s.topics.find(t=>theoryIndex[t.id])?.id||''}
 dominioSelected=id;dominioGroup=id?splitGroup(id):'esp';go('Domínio');
}
function dominioOpenGroup(g){
 if(!dominioGroups.includes(g))return;
 dominioGroup=g;
 const choice=strategyNext(g)?.id||s.topics.find(t=>theoryIndex[t.id]&&splitGroup(t.id)===g)?.id||'';
 dominioSelected=choice;go('Domínio');
}
function dominioChooseGroup(g){if(!dominioGroups.includes(g))return;dominioOpenGroup(g)}
function dominioChooseTopic(id){if(theoryIndex[id]&&topic(id)){dominioSelected=id;dominioGroup=splitGroup(id);render()}}
function dominioHomeEntry(next){
 const name=next?.t?.name||'Escolha um conteúdo';
 return '<section class="card studio-panel dominio-home"><div><h2>O que preciso saber?</h2><p>'+esc(name)+' · P1 essenciais, P2 complementares, resumo e recuperação ativa.</p></div><button class="primary" onclick="dominioOpen()">Abrir roteiro de estudo</button></section>';
}
function dominioHistory(pool,h){
 const last=pool.map(q=>h.byBase.get(q.id)?.filter(a=>!a.study).at(-1)).filter(Boolean),safe=last.filter(a=>a.ok&&!a.guess&&!a.blank).length;
 return {n:last.length,safe,weak:last.length-safe};
}
function dominioP1Block(rows,buckets,history){
 // Intercale os subtópicos, priorizando inéditas e erros dentro de cada um.
 const queues=rows.filter(r=>r.priority===1).map(r=>strategyDistinct(buckets.get(r.id)||[],history,new Set(),15));
 const seen=new Set(),block=[];
 for(let i=0;i<15;i++){
  for(const queue of queues){
   const q=queue[i];
   if(!q)continue;
   const stem=dominioNorm(q.stem);
   if(seen.has(stem))continue;
   seen.add(stem);
   block.push(q);
   if(block.length===15)return block;
  }
 }
 return block;
}
function dominioQuestionButton(id,key,qs){
 const group='dominio-'+id+'-'+(key||'all');
 const batch=Object.entries(s.revisionBatches||{}).reverse().find(([k,b])=>b.group===group&&revisionProgress(k).done<revisionProgress(k).total);
 if(key==='p1'){
  if(batch)return '<button class="primary" data-token="'+esc(batch[0])+'" onclick="quizSet(\'revision:\'+this.dataset.token)">Continuar bloco P1</button>';
  return qs.length?'<button class="primary" data-id="'+esc(id)+'" onclick="dominioStart(this.dataset.id,\'p1\')">Praticar todos os P1 · até '+qs.length+(qs.length===1?' questão':' questões')+'</button>':'<small>Sem questões classificadas como P1 neste assunto.</small>';
 }
 return batch?'<button class="primary" data-token="'+esc(batch[0])+'" onclick="quizSet(\'revision:\'+this.dataset.token)">Continuar questões</button>':qs.length?'<button data-id="'+esc(id)+'" data-key="'+esc(key)+'" onclick="dominioStart(this.dataset.id,this.dataset.key)">'+(key?'Praticar subtópico':'Praticar o conteúdo')+' · até '+Math.min(key?5:10,qs.length)+'</button>':'<span class="dominio-muted">Sem questões identificadas</span>';
}
function dominioStart(id,key=''){
 if(!theoryIndex[id]||!topic(id))return;
 const d=dominioBuckets(id),group='dominio-'+id+'-'+(key||'all'),exists=Object.entries(s.revisionBatches||{}).reverse().find(([k,b])=>b.group===group&&revisionProgress(k).done<revisionProgress(k).total);
 if(exists){quizSet('revision:'+exists[0]);return}
 const history=strategyHistory(),limit=key?5:10;
 let selected=[],used=new Set(),seenStems=new Set();
 const add=q=>{const stem=dominioNorm(q.stem);if(used.has(q.id)||seenStems.has(stem))return false;used.add(q.id);seenStems.add(stem);selected.push(q);return true};
 if(key==='p1'){
  dominioP1Block(d.rows,d.buckets,history).forEach(add);
 }else if(key){
  const pool=d.buckets.get(key)||[];
  for(const q of strategyDistinct(pool,history,new Set(),limit))add(q);
 }else{
  // Uma questão de cada subtópico identificável primeiro. Depois completa com o banco geral.
  for(const r of d.rows.slice().sort((a,b)=>a.priority-b.priority)){
   if(selected.length>=limit)break;
   const next=strategyDistinct(d.buckets.get(r.id)||[],history,used,limit);
   for(const q of next){if(add(q))break}
  }
  if(selected.length<limit)for(const q of strategyDistinct(d.pool,history,used,limit-selected.length)){add(q)}
 }
 if(!selected.length){alert('Não há questões disponíveis nesse recorte. Use o treino geral do assunto ou importe o banco em Cobertura.');return}
 s.revisionBatches??={};let n=1,date=today();while(s.revisionBatches[date+'-'+n])n++;const token=date+'-'+n;
 s.revisionBatches[token]={date,group,items:selected.map(q=>({id:q.id,target:revisionGroup(q)})),dominio:{topic:id,section:key}};
 if(!save())return;quizSet('revision:'+token);
}
function dominioCompact(notes,rows,row){
 if(!notes)return [];
 const list=[...(notes[0]||[]),...(notes[1]||[])];
 if(!row)return list;
 return list.map(note=>({note,score:dominioScore(note,row)})).filter(x=>x.score>0).sort((a,b)=>b.score-a.score).slice(0,3).map(x=>x.note);
}
function dominioAnnotate(notes){
 const a=[...(notes?.[0]||[]).slice(0,3),...(notes?.[1]||[]).slice(0,3),...(notes?.[3]||[]).slice(0,1)];
 return a.length?'<ul class="dominio-notes">'+a.map(x=>'<li>'+cheatItem(x)+'</li>').join('')+'</ul>':'<p>Anote conceito, regra, exceção e um exemplo de aplicação.</p>';
}
function dominioNoteBlock(id,section,notes,label){
 return '<section class="dominio-paper"><h3>'+esc(label)+'</h3><small>Copie somente as palavras-chave que você ainda não consegue recuperar sozinho.</small>'+dominioAnnotate(notes)+'<details><summary>Ver resumo completo, exemplos e pegadinhas</summary>'+cheatGroups(id,section)+'</details></section>';
}
function dominioRowPanel(id,row,qs,h){
 const checked=dominioChecked(id,row.id),history=dominioHistory(qs,h),leg=splitGroup(id)==='leg',notes=cheatNotes[cheatKey(id,leg?row.id:undefined)],items=dominioCompact(notes,[],leg?null:row);
 const mark='<label class="dominio-check"><input type="checkbox" data-id="'+esc(id)+'" data-key="'+esc(row.id)+'" '+(checked?'checked':'')+' onchange="dominioSet(this.dataset.id,this.dataset.key,this.checked)"> Consigo explicar sem olhar</label>';
 const short=leg?dominioAnnotate(notes):items.length?'<ul class="dominio-notes">'+items.map(x=>'<li>'+cheatItem(x)+'</li>').join('')+'</ul>':'<p class="dominio-muted">Use o resumo do tema acima e formule uma definição, uma regra e um exemplo para este subtópico.</p>';
 const status=history.n?history.safe+'/'+history.n+' acertos seguros no banco identificado':'Ainda sem tentativa avaliada neste recorte';
 return '<div class="dominio-row '+(checked?'is-checked':'')+'"><div class="dominio-row-head"><span class="dominio-priority p'+row.priority+'">P'+row.priority+'</span><div><strong>'+esc(row.name)+'</strong><small>'+esc(status)+' · '+qs.length+' questões identificadas</small></div></div><details><summary>O que anotar / recuperar</summary>'+short+(leg&&notes?'<details><summary>Resumo completo e pegadinhas</summary>'+cheatGroups(id,row.id)+'</details>':'')+'<p><small>Referência opcional: p. '+esc(theoryRange(row.start,row.end))+' · confira o limite no sumário.</small></p></details><div class="dominio-row-actions">'+mark+dominioQuestionButton(id,row.id,qs)+'</div></div>';
}
function dominioPanel(){
 const options=s.topics.filter(t=>theoryIndex[t.id]&&strategyTopicOK(t.id)).filter(t=>splitGroup(t.id)===dominioGroup);
 if(!options.some(t=>t.id===dominioSelected))dominioSelected=options[0]?.id||'';
 const id=dominioSelected,t=topic(id);if(!id||!t)return heading('O que preciso saber?','Nenhum tópico disponível nesta matéria.')+'<button onclick="dominioOpen()">Voltar ao roteiro sugerido</button>';
 const ranked=strategyRanking(),order=new Map(ranked.map((x,i)=>[x.id,i])),sorted=options.slice().sort((a,b)=>(order.get(a.id)??999)-(order.get(b.id)??999)),{rows,pool,buckets}=dominioBuckets(id),h=strategyHistory(),e=strategyEvidenceFor(id),leg=splitGroup(id)==='leg',ess=rows.filter(r=>r.priority===1),com=rows.filter(r=>r.priority===2),done=rows.filter(r=>dominioChecked(id,r.id)).length,essDone=ess.filter(r=>dominioChecked(id,r.id)).length,overall=dominioHistory(pool,h),unknown=buckets.get('')||[];
 const evidence=e.local?'Norma municipal expressamente indicada no edital.':e.count?'Grupo temático identificado em '+e.count+'/4 provas consultadas. A frequência não foi medida por subtópico.':'Tema do material cadastrado; sem ocorrência específica confirmada na amostra anterior.';
 const chooser='<div class="card studio-panel dominio-chooser"><div class="dominio-field"><label for="dominio-materia">Matéria</label><select id="dominio-materia" onchange="dominioChooseGroup(this.value)">'+dominioGroups.map(g=>'<option value="'+g+'" '+(g===dominioGroup?'selected':'')+'>'+dominioLabels[g]+'</option>').join('')+'</select></div><div class="dominio-field"><label for="dominio-assunto">Assunto · ordenado por prioridade estratégica</label><select id="dominio-assunto" onchange="dominioChooseTopic(this.value)">'+sorted.map(x=>'<option value="'+esc(x.id)+'" '+(x.id===id?'selected':'')+'>'+esc(x.name)+'</option>').join('')+'</select></div><button onclick="dominioOpen()">Abrir assunto recomendado</button></div>';
 const summary=leg?'<div class="dominio-paper"><h3>O que anotar no papel</h3><p>Por subtópico: competência (quem faz), regra, prazo ou quórum (se houver), exceção e uma pergunta de recuperação. Abra os resumos abaixo. Confira valores, prazos e redação na norma vigente indicada no edital.</p></div>':dominioNoteBlock(id,undefined,cheatNotes[cheatKey(id)],'O que anotar no papel');
 const section=(arr,title,desc)=>arr.length?'<section class="card studio-panel dominio-section"><h2>'+title+'</h2><p><small>'+desc+'</small></p>'+(arr===ess?'<div class="line">'+dominioQuestionButton(id,'p1',dominioP1Block(ess,buckets,h))+'</div>':'')+arr.map(r=>dominioRowPanel(id,r,buckets.get(r.id)||[],h)).join('')+'</section>':'';
 const optional=leg?'Não use leis de outros municípios. A leitura integral da lei e detalhes de outros cargos podem ficar para depois do núcleo, mas a norma do edital continua exigível.':'Aprofundamento doutrinário, histórico ou técnico além dos subtópicos cadastrados e exercícios muito especializados. Não trate P2 ou conteúdo expresso do edital como descartado.';
 return '<div class="dominio-page"><div class="studio-page-head"><div><h1>O que preciso saber?</h1><p>Roteiro de domínio · reta final FURB</p></div><button onclick="go(\'Início\')">Voltar a Hoje</button></div>'+chooser+'<section class="card studio-panel dominio-overview"><div class="studio-section-head"><div><h2>'+esc(t.name)+'</h2><p><small>'+esc(evidence)+'</small></p></div><span class="tag">'+(leg?'Lei local':splitGroup(id)==='esp'?'0,25 por acerto':'0,15 por acerto')+'</span></div><div class="dominio-metrics"><div><small>Essenciais recuperados</small><strong>'+essDone+'/'+ess.length+'</strong></div><div><small>Checklist completo</small><strong>'+done+'/'+rows.length+'</strong></div><div><small>Seguros · banco</small><strong>'+(overall.n?overall.safe+'/'+overall.n:'—')+'</strong></div></div><progress max="'+(rows.length||1)+'" value="'+done+'"></progress><div class="dominio-cycle"><strong>Hoje: leia P1 → anote → pratique → feche o caderno → recupere de memória → corrija.</strong><p>Não é preciso marcar tudo de uma vez. Marque cada item só quando conseguir explicá-lo sem consultar. Isso não altera a marcação do Edital nem sua nota.</p></div>'+summary+'<div class="line">'+dominioQuestionButton(id,'',pool)+'<button data-id="'+esc(id)+'" onclick="quizSet(\'topic:\'+this.dataset.id)">Banco original (sem filtro estratégico)</button></div><small>'+pool.length+' questões no tema · '+unknown.length+' ainda não classificadas em subtópico. A triagem automática usa termos dos enunciados; pode haver sobreposição ou classificação imperfeita. As questões sem recorte continuam no treino geral.</small></section>'+section(ess,'P1 · Domine primeiro','Conceitos e regras centrais para o assunto. A ordem é pedagógica, não uma estimativa estatística de incidência por subtópico.')+section(com,'P2 · Complete em seguida','Exceções, detalhes e aplicações que também podem cair. Volte a eles depois dos essenciais.')+'<section class="card studio-panel dominio-section"><h2>P3 · Aprofundamento opcional</h2><p>'+esc(optional)+'</p><p><small>Prioridade não é exclusão do edital. <a href="https://concursos.furb.br/informacoes/581" target="_blank" rel="noopener">Confira o edital oficial e as erratas.</a></small></p></section><section class="card studio-panel"><h2>Depois do estudo</h2><p>Faça o teste de questões inéditas no painel de Hoje. As revisões D+1, D+3 e D+7 e o Caderno de Erros continuam ativos.</p><button onclick="go(\'Início\')">Ir a Testar se aprendi</button></section></div>';
}
function dominioInstall(){
 if(!pages.includes('Domínio'))pages.push('Domínio');
 pageNames['Domínio']='Roteiros de domínio';studioIcons['Domínio']='target';
 const oldTitle=revisionGroupTitle,oldEnd=revisionEnd;
 revisionGroupTitle=g=>{if(typeof g==='string'&&g.startsWith('dominio-')){const id=g.match(/^dominio-(furb-\d+)/)?.[1];return 'Treino de domínio · '+(topic(id)?.name||'Conteúdo')}return oldTitle(g)};
 revisionEnd=(token,scope,latest)=>{const base=oldEnd(token,scope,latest),meta=s.revisionBatches?.[token]?.dominio;return meta?base+'<section class="card"><button class="primary" data-id="'+esc(meta.topic)+'" onclick="dominioOpen(this.dataset.id)">Voltar ao roteiro de domínio</button><p><small>Confira os itens que ainda não consegue explicar e volte aos erros.</small></p></section>':base};
 const query=new URLSearchParams(location.search);
 if(query.get('lista')==='dominio'){
  const id=query.get('tema');dominioSelected=theoryIndex[id]&&topic(id)?id:strategyNext()?.id||'';
  dominioGroup=dominioSelected?splitGroup(dominioSelected):'esp';page='Domínio';
 }
}
