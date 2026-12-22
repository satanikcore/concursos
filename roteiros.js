/* Textos próprios. As letras mudam entre listas, por isso a correção acompanha o texto da opção. */
const guideCases=[
 {
  id:'natureza', topic:'furb-40', test:/natureza juridica da licitacao|licitacao.*(conceito|definida como)|o que e (uma )?licitacao/,
  plain:'Quando a prefeitura faz uma licitação, o que exatamente ela está fazendo, do ponto de vista do Direito?',
  steps:[
   '“Natureza jurídica” pede a categoria em que algo se encaixa. Repare no substantivo que abre cada opção.',
   'Imagine a prefeitura comprando computadores. Ela publica as condições, recebe propostas e compara os resultados. Em que momento se assina o contrato?',
   'Um ato é uma decisão isolada. Um procedimento reúne etapas. Já um contrato registra compromissos entre as partes. Qual dessas ideias explica todo o caminho da escolha?',
   'Separe a escolha do fornecedor da assinatura e de uma eventual disputa na Justiça. Verifique também se quem escolhe pode ignorar os critérios do edital.',
   'Quando um órgão compra, ele precisa justificar como escolheu. A licitação organiza a disputa. O edital anuncia critérios, os interessados apresentam ofertas e o órgão julga conforme as regras. Depois pode vir a contratação. Pense no que liga todas essas etapas e em qual resultado a compra precisa produzir.'
  ],
  notes:['Licitação organiza a seleção da proposta.','Há uma sequência de atos sujeita à lei e ao edital.','Procura-se o resultado mais vantajoso, que pode envolver custo e qualidade.','A escolha precede a assinatura do contrato.'],
  trap:'Confundir o caminho usado para escolher com o contrato que pode ser assinado depois.',
  cue:'Ao ler “natureza jurídica”, dê um nome ao conjunto de etapas antes de olhar as opções.',
  ref:'Lei 14.133/2021, arts. 5º, 11 e 17',
  why:[
   [/contrato de adesao|assinatura do contrato/,'O contrato formaliza obrigações depois da escolha. A pergunta trata da escolha em si.'],
   [/procedimento administrativo|sequencia de atos/,'Há várias etapas administrativas com critérios legais e do edital. Elas permitem comparar as ofertas e selecionar a proposta vantajosa.'],
   [/discricionario|decisao isolada/,'Reduz várias etapas a uma decisão isolada e sugere liberdade para escolher fora dos critérios de julgamento.'],
   [/judicial|tribunal/,'Um juiz pode examinar um conflito sobre a compra. A seleção das propostas ocorre na esfera administrativa.'],
   [/propriedade privada/,'Intervir na propriedade de alguém tem outra finalidade. Aqui o poder público procura contratar um fornecedor.']
  ],
  check:['Um município publicou critérios para comprar mesas, recebeu propostas e as julgou. Como classificar esse conjunto de etapas?', ['A assinatura do contrato de fornecimento.','Uma sequência de atos administrativos submetidos às regras da disputa.','Uma decisão isolada de preferência pessoal.','Um julgamento realizado por um tribunal.'],'B','A sucessão de atos para selecionar a proposta caracteriza o procedimento licitatório.']
 },
 {
  id:'poderes',topic:'furb-40',test:/exorbitantes|prerrogativas?.{0,50}(contrat|administracao)|mutabilidade|alteracao unilateral/,
  plain:'No contrato com uma empresa, qual poder especial a lei dá ao órgão público e quais são os limites dele?',
  steps:[
   'Prerrogativa significa poder especial. Primeiro descubra de quem é o poder que a questão pede.',
   'Uma escola em reforma precisa adequar o projeto. Pense no que a prefeitura pode exigir e nos direitos da construtora.',
   '“Unilateral” indica quem toma a decisão. “Imutável” significa que algo nunca muda. “Inexecução” é o descumprimento do combinado.',
   'Para cada opção, pergunte quem ganha um poder. Depois procure os limites desse poder. Uma proibição imposta ao órgão é uma prerrogativa dele?',
   'O poder público acompanha se a empresa cumpre o contrato. Em situações previstas em lei, também pode intervir na execução. Cada medida precisa de fundamento e tem limites. Uma coisa é ajustar especificações, outra é impor livremente um novo preço. O equilíbrio financeiro do contrato tem proteção própria.'
  ],
  notes:['Prerrogativa é um poder especial do órgão.','Exemplos incluem fiscalizar, aplicar sanções motivadas e ajustar o projeto nas hipóteses legais.','Alteração unilateral tem limites. Preservar o equilíbrio financeiro.'],
  trap:'Trocar o poder da Administração pelo direito da empresa ou por uma proibição.',
  cue:'Circule o sujeito e o verbo. Quem pode fazer o quê?',
  ref:'Lei 14.133/2021, arts. 104 e 124',
  why:[
   [/imutavel|congelar/,'Se os encargos mudam, pode ser necessário rever o valor para preservar o equilíbrio. Congelamento absoluto não é uma prerrogativa.'],
   [/direito do particular|empresa.{0,35}suspend/,'A opção atribui uma faculdade à empresa. A questão procura um poder da Administração.'],
   [/impossibilidade de fiscaliza|proibir a fiscaliza/,'O art. 104 permite ao órgão acompanhar e fiscalizar a execução. Aqui se inverte esse poder.'],
   [/alteracao unilateral|adequar as especificacoes/,'A Administração pode ajustar especificações por razão técnica justificada, nos limites legais e respeitando os direitos do contratado.'],
   [/proibicao de aplicacao|impedir.{0,30}sanc/,'O descumprimento parcial também pode gerar sanção motivada, observadas as garantias legais.']
  ],
  check:['Uma obra pública exige correção técnica justificada no projeto. Qual medida ilustra um poder da prefeitura dentro da lei?', ['Congelar todos os pagamentos, quaisquer que sejam as mudanças.','Proibir a fiscalização da obra.','Adequar as especificações dentro dos limites legais e preservar o equilíbrio financeiro.','Impedir toda sanção, ainda que a empresa descumpra o contrato.'],'C','A alteração técnica justificada tem limites e preserva os direitos do contratado.']
 },
 {
  id:'lindb',topic:'furb-39',test:/lindb.*(revis|juridica)|seguranca juridica.*(interpretacao|revisao)|mudanca de interpretacao/,
  plain:'Se o órgão mudou sua maneira de entender uma regra, como avaliar uma decisão que já estava concluída?',
  steps:[
   'Há duas datas no problema. Uma é a da decisão e outra é a da revisão.',
   'Imagine uma autorização concedida em 2022. Em 2026 o órgão passa a interpretar a norma de outra forma. O que mudou nesse intervalo?',
   'Revisar é examinar novamente. Invalidar é retirar a validade. Retroagir é fazer algo produzir efeito no passado.',
   'Separe uma falha que já existia quando o ato foi praticado de uma orientação que só apareceu depois.',
   'A segurança jurídica protege a confiança nas orientações públicas. Se o próprio Estado anunciou uma forma de agir, as pessoas puderam se organizar a partir dela. Na revisão, investigue se havia uma ilegalidade desde o início ou apenas uma leitura nova. A proteção se refere a situações já constituídas.'
  ],
  notes:['Segurança jurídica protege a confiança.','Revisar exige considerar as orientações da época do ato.','Mudança posterior, sozinha, não desfaz situação já consolidada.'],
  trap:'Confundir a possibilidade de revisar com uma autorização para desfazer tudo.',
  cue:'Trace uma linha do tempo. O possível problema já existia quando o ato nasceu?',
  ref:'LINDB, art. 24',
  why:[
   [/qualquer relevancia|apenas a lei em sentido estrito/,'A orientação geral pode vir também de jurisprudência majoritária e de práticas reiteradas de amplo conhecimento público.'],
   [/pode retroagir|anular atos preteritos|autoriza a invalidacao|automaticamente invalida/,'A mudança posterior, sozinha, não autoriza desfazer situações que já estavam consolidadas.'],
   [/independentemente da epoca|apenas a nova/,'Olhar só para a leitura atual apaga o contexto em que a pessoa confiou na orientação do órgão.'],
   [/cinco anos|qualquer tipo de revisao|qualquer revisao/,'O art. 24 orienta como revisar. Ele não cria essa proibição geral de revisão.'],
   [/orientacoes gerais da epoca|considerar a orientacao/,'É preciso examinar a orientação existente quando o ato foi produzido e preservar a confiança nas situações consolidadas.']
  ],
  check:['Uma licença já consolidada seguiu uma orientação pública. Anos depois o órgão mudou de entendimento. Qual cuidado decorre da segurança jurídica?', ['Considerar a orientação que existia na concessão e investigar se havia vício original.','Usar apenas a nova leitura, ignorando a concessão.','Afirmar que a mudança automaticamente invalida a licença.','Proibir qualquer revisão da licença.'],'A','A mudança posterior, por si só, não invalida uma situação plenamente constituída.']
 }
];
const guideSpecific={
 'furb-39-100':['O que o Direito Administrativo estuda?', 'Reduz o campo à política e exclui serviços administrativos.','O foco são os agentes, órgãos e entidades que atuam na função administrativa.','As normas estão em vários diplomas e alcançam muito mais do que empresas estatais.','Julgar conflitos e criar leis são funções distintas da atividade administrativa.','Relações típicas de Direito Privado não definem esse ramo do Direito Público.'],
 'furb-39-101':['Quando se fala em Administração no sentido subjetivo, o que está sendo observado?', 'Diretrizes políticas são orientações de governo. Aqui se pede quem administra.','Patrimônio é o conjunto de bens, e não o conjunto de sujeitos.','Polícia administrativa e intervenção são atividades. Isso corresponde ao sentido objetivo.','O sentido subjetivo identifica os sujeitos que atuam, como órgãos e agentes.','Serviço e fomento respondem a “o que faz?”, que é o sentido objetivo.'],
 'furb-39-102':['As normas do Direito Administrativo brasileiro ficam reunidas em um só código?','A comparação com os códigos Civil e Penal pressupõe uma consolidação geral que não existe aqui.','A matéria está espalhada pela Constituição, por leis e por outras normas.','Também há leis administrativas fora da Constituição, como a Lei de Licitações.','Estudos de autores ajudam a interpretar o Direito, mas não substituem toda a legislação.','Há normas escritas. O costume é apenas uma das fontes estudadas.'],
 'furb-40-126':['O que significa dizer que as características de quem foi contratado importam para o contrato?','As qualificações avaliadas explicam a escolha da pessoa ou empresa que assume a responsabilidade pelo objeto.','Não há livre substituição. Até a subcontratação de partes tem limites e depende das condições legais.','A comparação entre as partes não explica por que as qualidades do contratado importam.','A expressão não autoriza extinção arbitrária ou sem fundamento.','A relevância da pessoa contratada não torna a prestação gratuita.'],
 'furb-40-129':['Que resultado a lei quer alcançar quando o governo abre uma licitação?','Menor preço isolado não garante a compra mais vantajosa. A qualidade exigida também importa.','A igualdade de tratamento e a justa competição são objetivos expressos do art. 11.','A disputa busca um resultado vantajoso para a Administração, e não maximizar o lucro do vencedor.','Favorecer monopólios contraria a justa competição.','A localização no Distrito Federal não é objetivo geral do processo licitatório.'],
 'furb-40-130':['Qual modalidade da legislação anterior ficou fora da lista da Lei 14.133/2021?','O pregão continua previsto no art. 28, I. A pergunta busca a modalidade que saiu.','O leilão está no art. 28, IV. Ele continua sendo modalidade.','O diálogo competitivo consta do art. 28, V. Ele integra a lista atual.','A concorrência permanece no art. 28, II.','A tomada de preços não integra a lista do art. 28. O comando pede justamente a modalidade extinta.'],
 'furb-40-131':['Quais listas de contratação direta são fechadas e quais admitem outros casos?','A inexigibilidade admite outros casos de inviabilidade de competição.','A dispensa exige uma hipótese legal. Não se pode simplesmente criar outra por semelhança.','A dispensa depende de previsão legal. Para a inexigibilidade, o art. 74 exemplifica casos de competição inviável.','A expressão “em especial” no art. 74 indica que a relação de exemplos é aberta.','A alternativa inverte as espécies. É a inexigibilidade que admite exemplos além dos listados.']
};

// Comandos reescritos sem gabaritos. O caso completo permanece acima para consulta.
const guidePrompts={
 103:'Quando uma prática repetida pelo poder público pode ajudar a resolver uma questão jurídica?',
 104:'Quais são os dois princípios que sustentam o regime administrativo para o autor citado?',
 105:'Quais limites existem para quem cuida de bens e interesses que pertencem à coletividade?',
 106:'Um gestor quer contratar a empresa de um familiar sem fazer a disputa, alegando rapidez. Que limite está em jogo?',
 107:'O que a Escola do Serviço Público tentou explicar e onde essa explicação encontra limites?',
 108:'Se o órgão atua em uma relação de direito privado, o que acontece com seus deveres públicos?',
 109:'Qual afirmação sobre o alcance do Direito Administrativo no Brasil está errada?',
 110:'Qual instrumento ligado às decisões judiciais tem força obrigatória sobre a Administração?',
 112:'Qual é a diferença entre uma lei em sentido amplo e uma norma editada por um órgão administrativo?',
 113:'Quais fontes do Direito estão representadas pelas iniciais L, D, J e C e como são classificadas?',
 116:'Qual a diferença entre o interesse da população e o interesse do próprio aparelho estatal?',
 117:'Até onde o poder público pode ir quando invoca o interesse coletivo diante de uma pessoa?',
 118:'Como os poderes especiais da Administração convivem com os limites que ela precisa respeitar?',
 119:'O que sobra como atividade administrativa quando usamos o critério de exclusão?',
 120:'Que ideia Léon Duguit e a Escola de Bordeaux colocaram no centro da atuação do Estado?',
 121:'A lei deixou uma lacuna. O órgão pode recorrer a uma prática antiga que respeita as regras e a moralidade?',
 122:'Qual afirmação está errada sobre as fontes do Direito Administrativo e os limites da legalidade?',
 123:'O que muda entre falar do regime público especial e falar de todos os regimes usados pela Administração?',
 124:'Ao desapropriar terrenos para uma rodovia, que poderes o Estado usa e quais deveres precisa observar?',
 125:'O que distingue o bem da coletividade dos interesses do Estado como pessoa jurídica?',
 132:'Por quanto tempo pode durar a contratação direta motivada por emergência ou calamidade?',
 133:'Quando o órgão deixa de cumprir sua parte, o que a empresa pode fazer dentro dos limites da lei?',
 134:'Na reforma de um prédio público, qual é o limite de acréscimo que a empresa é obrigada a aceitar?',
 135:'Até onde o órgão pode mudar o contrato para atender a uma nova necessidade pública?',
 136:'Que limites e consequências existem quando o órgão decide mudar o contrato por conta própria?',
 137:'Quais pontos do contrato a Administração pode alterar sozinha e quais ficam protegidos?',
 138:'O poder de mudar o contrato é igual para todas as cláusulas? Compare as técnicas e as financeiras.',
 139:'Quais órgãos e entidades precisam seguir a Lei 14.133/2021?',
 140:'Como decidir se a proposta gera o resultado mais vantajoso para o órgão?',
 141:'Como diferenciar as duas situações em que o governo contrata diretamente, sem fazer a disputa?',
 142:'A prefeitura pode incluir no edital da escola critérios de reciclagem e economia de água?',
 143:'Quem responde pela governança das contratações e pelos mecanismos de controle de riscos?',
 144:'Em que circunstâncias os outros Poderes também precisam aplicar a Lei 14.133/2021?',
 145:'Além da administração direta, autarquias e fundações, quem mais está no alcance da lei?',
 146:'Em que situações e sob quais condições se pode usar o pregão?',
 147:'Que regra da nova lei descreve corretamente como funciona o leilão?',
 148:'Que característica distingue o concurso como forma de licitação?',
 149:'Qual critério de julgamento NÃO pode ser usado na concorrência?',
 150:'O que a lei permite fazer ao escolher uma modalidade e o modo de conduzir a licitação?',
 151:'Quais critérios e proibições o órgão precisa respeitar ao escolher como conduzir a disputa?',
 152:'Qual opção combina uma modalidade com a regra certa para conduzi-la?',
 153:'Como o poder público pode vender seus bens por meio de leilão?',
 154:'Para manutenção de veículos, qual limite de dispensa consta do texto original da lei? Ignore os reajustes posteriores, como pede a questão.',
 155:'Qual serviço NÃO entra nessa hipótese de inexigibilidade, mesmo com um especialista reconhecido?',
 156:'Que requisito permite contratar diretamente o artista do caso?',
 157:'Que parte do contrato pode ser ajustada e que garantias a empresa conserva?',
 158:'Em que situação a lei admite combinar a contratação verbalmente?',
 159:'Quando o órgão pode usar temporariamente bens ou pessoal ligados ao contrato?',
 160:'O serviço de R$ 8.500,00 poderia ser combinado verbalmente nas condições descritas, com pagamento imediato?',
 161:'Uma sociedade de economia mista vai comprar insumos para sua atividade principal. Qual lei se aplica e quais são as exceções?',
 162:'Como dividir tarefas para evitar que o mesmo agente concentre funções conflitantes?',
 163:'Como a avaliação do resultado da compra se relaciona com o planejamento e a governança?',
 164:'Que regra o órgão deve respeitar ao conversar com os participantes do diálogo competitivo?',
 165:'O órgão ainda não consegue definir a solução técnica. Qual modalidade atende ao caso e que condição ela exige?',
 166:'Qual opção descreve corretamente as regras específicas do diálogo competitivo e do leilão?',
 167:'Qual período deve ser considerado ao somar compras da mesma natureza para verificar o limite de dispensa?',
 168:'Qual documento ou justificativa é exigido pelo art. 72 na contratação direta?'
};
const guideExamples=[
 [/principios? fundamentais|pedras de toque|indisponibilidade|interesse publico primario|interesse publico secundario|regime juridico.administrativo/,'Uma escola tem dinheiro para reformar o telhado. Quem administra o recurso pode gastá-lo como se fosse seu? O que justifica o poder de decidir e o que o limita?'],
 [/subjetivo|organico/,'A secretaria de saúde organiza uma campanha de vacinação. Qual parte da frase nomeia quem atua? Qual descreve o que foi feito?'],
 [/jurisprudencia|fonte[s ]|codificad|costumes?/,'Um manual escrito por um professor, uma decisão de tribunal e uma prática repetida do órgão têm origens diferentes. Quem produziu cada uma?'],
 [/objetivos?|vantajosidade|resultado.{0,35}vantajoso/,'Dois equipamentos funcionam igual. Um custa menos na compra e o outro consome menos energia por anos. Que fatores entrariam na comparação?'],
 [/clausula|mutabilidade|alteracao unilateral|contratos? administrativos?/,'Um projeto de obra precisa mudar durante a execução. Separe o que muda no serviço do que muda no pagamento à empresa.'],
 [/pregao|modalidade|dialogo competitivo|leilao/,'Compare três necessidades da prefeitura. Comprar papel comum, vender um veículo e escolher um projeto artístico. Em que a finalidade de cada disputa muda?'],
 [/inexigib|dispensa|contratacao direta/,'Compare uma compra de baixo valor com outra em que só um fornecedor consegue atender. Em qual delas haveria concorrência se o órgão abrisse disputa?'],
 [/aplicacao|abrangencia|submetidas|economia mista/,'Uma prefeitura, uma Câmara e uma empresa estatal compram materiais. Primeiro identifique a natureza de cada entidade e em qual função ela está atuando.'],
 [/prazo|dias uteis|duracao/,'Uma tarefa começa na sexta-feira. Contar três dias úteis e contar três dias corridos muda a data final. Antes da conta, encontre a unidade e o início do prazo.'],
 [/motivo|finalidade|objeto do ato/,'Um prédio foi interditado por risco de queda para proteger moradores. Diferencie o fato, o resultado imediato e a finalidade pretendida.'],
 [/crase/,'Compare “fui à escola” e “comecei a estudar”. O que vem depois de cada a? Caberia um artigo ali?'],
 [/maioria|quorum/,'Há 13 cadeiras e 9 vereadores presentes. A fração pedida incide sobre 13 ou sobre 9?']
];

Object.assign(guideSpecific,{
 'furb-13-362':['Qual forma verbal completa a fala, com o pronome na posição certa para o futuro indicado?', 'O final “-riam” indica futuro do pretérito e o pronome ficou depois do verbo flexionado.','Na norma exigida pela banca, a fala não começa pelo pronome átono.','A ênclise foi usada diretamente no futuro do presente. Nessa construção, falta encaixar o pronome na forma verbal.','O pronome se encaixa entre o infinitivo e a terminação do futuro do presente. É mesóclise.','O pronome está no meio, mas a terminação indica futuro do pretérito. A fala anuncia uma publicação futura.'],
 'furb-36-6':['Um órgão divide tarefas sem criar outra pessoa jurídica. Que nome tem essa divisão?','Delegar a execução a outra pessoa ultrapassa a divisão interna descrita.','A outorga pressupõe outra pessoa jurídica para receber a atribuição.','O enunciado fala de organização interna, sem repartir poder político entre entes federativos.','Os órgãos pertencem à mesma pessoa jurídica. A divisão é interna.','Concentrar reúne atribuições. No exemplo, as tarefas foram distribuídas.'],
 'furb-38-69':['O agente usou uma remoção para se vingar. Qual elemento do ato foi desviado?','A remoção foi usada para alcançar um fim pessoal. Esse desvio compromete a finalidade.','A falta de atribuição legal seria questão de competência. O enunciado destaca o propósito de vingança.','Para haver excesso de poder, seria preciso identificar atuação além da competência. O caso destaca o fim perseguido.','A remoção é medida juridicamente possível. O abuso está no uso que a autoridade fez dela.','Não há indício de defeito no modo de formalizar a remoção. O problema é o objetivo pessoal.'],
 'furb-39-103':[guidePrompts[103],'Uma prática reiterada não adquire automaticamente a hierarquia de uma lei.','O simples costume administrativo não vincula todos os juízes.','Uma prática não pode ser usada como autorização para contrariar uma lei expressa.','A vedação absoluta ignora o uso do costume para preencher lacunas compatíveis com a lei.','A hipótese é a de costume que supre uma lacuna sem afastar norma vigente.'],
 'furb-39-104':[guidePrompts[104],'Um princípio fundamenta as prerrogativas. O outro explica por que o gestor não pode dispor livremente do interesse coletivo.','São princípios administrativos importantes, mas esse par trata da conduta ética e da qualidade dos resultados.','O par trata de transparência e adequação das medidas. A pergunta pede a base dos poderes e das restrições.','Legalidade e impessoalidade orientam a atuação. A expressão do autor remete ao binômio específico do regime administrativo.','Rever seus próprios atos e manter o serviço são temas distintos das duas bases gerais pedidas.'],
 'furb-39-105':[guidePrompts[105],'Desapropriar é uma prerrogativa de intervenção. Procure uma obrigação que limita a escolha do gestor.','A requisição dá um poder ao Estado. A questão pede uma restrição ao administrador.','Aplicar multa é manifestação de poder sancionador. Aqui interessa o dever de seguir uma seleção impessoal.','O concurso impede que o gestor trate cargos efetivos como se fossem seus para distribuir.','A extinção unilateral é um poder contratual sujeito a condições. Ela não ilustra o limite de escolha pedido.'],
 'furb-39-106':[guidePrompts[106],'O gestor lida com recursos de terceiros. Sua vontade pessoal não basta para dispensar a disputa.','O problema é ignorar um limite obrigatório para favorecer um familiar. Não se trata de abrir mão de uma vantagem estatal.','A ideia de igualdade entre as partes não explica por que o gestor precisa respeitar o procedimento de contratação.','Uma presunção não corrige uma contratação indevida nem substitui o fundamento legal da dispensa.','O agente não é dono dos recursos e deve respeitar as restrições que protegem a coletividade.'],
 'furb-39-114':['Como avaliar um ato já concluído quando o órgão passa a interpretar a norma de outra maneira?','O art. 24 admite outras orientações gerais, inclusive práticas reiteradas de amplo conhecimento público.','Uma nova leitura não cria, por si, o dever de anular decisões antigas.','A revisão considera o contexto original e protege as situações consolidadas contra mudanças posteriores de interpretação.','A proteção existe justamente porque as pessoas podem confiar nas orientações públicas da época.','A simples invocação de interesse posterior não permite ignorar o contexto em que o ajuste foi concluído.'],
 'furb-39-115':['A orientação do órgão mudou depois do ato. O que pode ser levado em conta na revisão desse caso?','Nem toda prática impede a revisão. O art. 24 disciplina como ela deve ocorrer.','A revisão precisa considerar o contexto original. Uma mudança posterior isolada não desfaz situação consolidada.','A jurisprudência administrativa majoritária pode constituir orientação geral para esse fim.','A leitura nova não torna automaticamente ilegal a decisão passada.','A LINDB não impede toda revisão pela existência de divergência entre autores.'],
 'furb-40-132':[guidePrompts[132],'O art. 75, VIII, prevê parcelas de obras e serviços concluíveis em até um ano da ocorrência da emergência ou calamidade.','Existe limite de tempo mesmo se a emergência persistir.','O inciso não adota esse prazo de 90 dias nem autoriza a prorrogação indicada.','Dois anos excedem o prazo previsto para concluir essas parcelas.','A questão pede a Lei 14.133. O limite do art. 75, VIII, ultrapassa 180 dias.'],
 'furb-40-133':[guidePrompts[133],'O atraso de qualquer duração não basta. Existe uma condição temporal.','O art. 137, § 3º, prevê opção pela suspensão em situações definidas.','A regra exige atraso superior a dois meses contado da emissão da nota fiscal, observadas as exceções do art. 137, § 3º.','Noventa dias não são o marco estabelecido pelo art. 137, § 2º, IV.','O dispositivo não cria esse prazo de 30 dias nem exige a autorização mencionada.'],
 'furb-40-134':[guidePrompts[134],'O art. 125 não fixa 10% como teto geral. Observe a palavra “reforma”.','O caso trata de uma obrigação imposta por uma das partes. O acordo mútuo não responde à pergunta.','O limite de 25% é a regra geral. O enunciado trata da exceção para acréscimos em reforma.','Para acréscimos na reforma de edifício ou equipamento, o art. 125 prevê até 50% do valor inicial atualizado.','A exceção de 50% é específica para acréscimos nessas reformas. Ela não foi estendida a toda supressão.'],
 'furb-40-139':[guidePrompts[139],'O Legislativo e o Judiciário também contratam no exercício de função administrativa.','As empresas estatais têm regime próprio, com ressalvas legais. A palavra “todas” amplia a regra.','O alcance não se limita à esfera federal. Estados e municípios também entram.','O art. 1º alcança a administração direta, autárquica e fundacional nas diferentes esferas da Federação.','Ser entidade privada sem qualquer vínculo de fomento não é o critério geral de incidência do art. 1º.'],
 'furb-40-140':[guidePrompts[140],'A vantajosidade precisa ser demonstrada a partir de critérios objetivos.','Excluir de antemão os aspectos ambientais ignora o ciclo de vida e a sustentabilidade.','Manutenção, uso e descarte podem mudar o custo ao longo da vida do bem.','Preço inicial elevado não é uma proibição automática. É preciso avaliar o resultado.','O desembolso de hoje não mede, sozinho, o custo ao longo da vida útil.'],
 'furb-40-141':[guidePrompts[141],'Cada forma de contratação direta exige seu próprio fundamento.','A inviabilidade da disputa é o ponto central do art. 74. Os exemplos não esgotam todas as hipóteses.','Fornecedor exclusivo, quando comprovada a inviabilidade de competição, é exemplo de inexigibilidade.','O raciocínio está invertido. Na dispensa a competição pode ser possível.','A expressão “em especial” indica exemplos, e não uma lista fechada.'],
 'furb-40-149':[guidePrompts[149],'Maior retorno econômico pode ser critério da concorrência. A questão pede o que fica de fora.','Técnica e preço é critério admitido para a concorrência.','Maior lance é critério do leilão. Essa é a exceção pedida.','Menor preço integra os critérios admitidos na concorrência.','Melhor técnica ou conteúdo artístico integra a lista aplicável à concorrência.']
});
