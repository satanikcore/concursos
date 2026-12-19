/* Estúdio FURB — Royal Violet. New presentation layer; existing records stay in the original storage. */
const studioOriginalStorage=(()=>{try{const raw=localStorage.getItem('furb-studio-v1');return raw&&JSON.parse(raw).studioLayoutVersion!==34?raw:null}catch(e){return null}})();
const studioBackupPromise=(async()=>{
 if(!studioOriginalStorage||typeof indexedDB==='undefined')return false;
 try {
  const db=await new Promise((res,rej)=>{const r=indexedDB.open('furb-pre-royal-violet',1);r.onupgradeneeded=()=>r.result.createObjectStore('snapshots');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
  await new Promise((res,rej)=>{const tx=db.transaction('snapshots','readwrite'),st=tx.objectStore('snapshots'),r=st.get('before-v34');r.onsuccess=()=>{if(!r.result)st.put(studioOriginalStorage,'before-v34')};tx.oncomplete=res;tx.onerror=()=>rej(tx.error);tx.onabort=()=>rej(tx.error)});
  db.close();return true;
 }catch(e){return false}
})();
async function studioExportBefore(){
 await studioBackupPromise;
 try {
  const db=await new Promise((res,rej)=>{const r=indexedDB.open('furb-pre-royal-violet',1);r.onupgradeneeded=()=>r.result.createObjectStore('snapshots');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});
  const raw=await new Promise((res,rej)=>{const r=db.transaction('snapshots').objectStore('snapshots').get('before-v34');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)});db.close();
  if(raw){download('backup-antes-royal-violet.json',raw,'application/json');return}
 }catch(e){}
 if(studioOriginalStorage){download('backup-antes-royal-violet.json',studioOriginalStorage,'application/json');return}
 alert('Não há uma cópia anterior neste dispositivo. Use o backup atual para exportar seu progresso.');
}
async function studioExportBank(){try{const x=await bankRead();if(!x){alert('Nenhum banco privado instalado neste dispositivo.');return}download('banco-privado-furb.json',JSON.stringify(x),'application/json')}catch(e){alert('Não foi possível exportar o banco privado. Guarde o JSON original.')}}

const studioIcons={'Início':'home','Questões':'book','Flashcards':'refresh','Simulados':'clipboard','Desempenho':'chart','Configurações':'settings','Cobertura':'chart','Ciclos':'calendar','Calendário':'calendar','Edital':'list','Materiais':'folder','Revisões':'refresh','Caderno de erros':'alert','Raio-X':'chart','Glossário':'book','Minha rotina':'clock','Backup':'shield','Macetes':'bulb'};
function studioIcon(name){
 const paths={home:'<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',book:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',refresh:'<path d="M20 8a8 8 0 0 0-14-3L3 8m0-5v5h5m-4 8a8 8 0 0 0 14 3l3-3m0 5v-5h-5"/>',clipboard:'<rect x="5" y="5" width="14" height="16" rx="2"/><rect x="9" y="2" width="6" height="5" rx="1"/><path d="m9 14 2 2 4-4"/>',chart:'<path d="M3 3v18h18M7 16v-4m5 4V8m5 8V5"/>',settings:'<circle cx="12" cy="12" r="3"/><path d="m10 3 4 0 .8 3.1 2 .9 2.8-1.4 2 3.4-2.3 2.2v2.6l2.3 2.2-2 3.4-2.8-1.4-2 .9L14 21h-4l-.8-3.1-2-.9-2.8 1.4-2-3.4 2.3-2.2v-2.6L2.4 9l2-3.4L7.2 7l2-.9z"/>',calendar:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M7 3v4m10-4v4M3 10h18"/>',list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h1M3 12h1M3 19h1"/>',folder:'<path d="M3 6h7l2 2h9v12H3z"/>',alert:'<circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 4h.01"/>',clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',shield:'<path d="m12 3 8 3v7c0 4-4 7-8 9-4-2-8-5-8-9V6z"/><path d="m8 12 3 3 5-5"/>',bulb:'<path d="M9 18h6m-5 3h4M8 14a6 6 0 1 1 8 0l-1 2H9z"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',check:'<path d="m5 12 4 4L19 6"/>',play:'<path d="m9 5 12 7-12 7z"/>',target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>'};
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">'+(paths[name]||paths.list)+'</svg>';
}
function studioNav(){
 document.body.classList.toggle('focus-mode',!!s.focusMode);
 const snap=revisionSnapshot(),dues=snap.rows.filter(x=>x.due&&x.poolSize).length,units=baseUnits(),covered=units.filter(baseCovered).length;
 const links=['Início','Questões','Flashcards','Simulados','Desempenho'];
 const active=p=>p===page||(p==='Configurações'&&!links.includes(page));
 const navItem=(p,mobile=false)=>'<button type="button" class="'+(active(p)?'active ':'')+(mobile?'studio-mobile-item':'studio-nav-item')+'" data-page="'+esc(p)+'" onclick="go(this.dataset.page)" '+(active(p)?'aria-current="page"':'')+'>'+studioIcon(studioIcons[p])+'<span>'+esc(pageNames[p]||p)+'</span>'+(!mobile&&p==='Flashcards'&&dues?'<b class="studio-nav-count">'+dues+'</b>':'')+'</button>';
 $('nav').innerHTML=links.map(p=>navItem(p)).join('');
 $('studio-side-bottom').innerHTML='<button class="studio-side-progress" onclick="go(\'Edital\')"><span>Edital estudado <strong>'+covered+'/'+units.length+'</strong></span><progress value="'+covered+'" max="'+(units.length||1)+'"></progress><small>São Francisco do Sul · FURB</small></button>'+navItem('Configurações');
 $('mobile').innerHTML=links.map(p=>navItem(p,true)).join('');
 document.body.dataset.page=page;
}
function studioTopbar(){
 const label=pageNames[page]||page,extra=!['Início','Questões','Flashcards','Simulados','Desempenho','Configurações'].includes(page);
 const day=new Date(today()+'T12:00:00').toLocaleDateString('pt-BR',{day:'numeric',month:'short',year:'numeric'});
 return '<header class="studio-topbar"><div class="studio-breadcrumb"><button class="studio-mobile-brand" onclick="go(\'Início\')">estúdio<span>.</span></button><span>Área de estudos</span><span class="studio-slash">/</span>'+(extra?'<button class="studio-link" onclick="go(\'Configurações\')">Configurações</button><span class="studio-slash">/</span>':'')+'<strong>'+esc(label)+'</strong></div><div class="studio-top-right"><button class="studio-sync" onclick="go(\'Backup\')" title="Backup e sincronização"><i></i><small id="app-status">'+esc(appStatus())+'</small></button><span class="studio-date">'+esc(day)+'</span><button class="studio-icon-button" onclick="go(\'Configurações\')" aria-label="Configurações">'+studioIcon('settings')+'</button></div></header>';
}
function studioMinutes(m){m=Math.round(m)||0;return m>=60?Math.floor(m/60)+'h'+(m%60?' '+m%60+'min':''):m+'min'}
function studioDraft(a){return a&&typeof a.list==='string'&&a.page==='Questões'?a:null}
function studioDurableList(v){return isMini(v)||/^(personal:|battery:|revision:|topic:|leg\d)/.test(v)}
function studioIsExpired(a){return !a||(!studioDurableList(a.list)&&a.date!==today())}
function studioLastQuiz(){return studioDraft(s.lastQuizActivity)||studioDraft(s.lastActivity)}
function studioDraftFor(v){return studioDraft(s.quizDrafts?.[v])||(studioLastQuiz()?.list===v?studioLastQuiz():null)}
function studioListName(v){
 if(!v)return 'Último treino';
 if(v.startsWith('topic:'))return topic(v.slice(6))?.name||'Banco por assunto';
 if(v.startsWith('revision:'))return revisionListTitle(v.slice(9));
 if(v.startsWith('personal:'))return 'Simulado cumulativo';
 if(v.startsWith('battery:'))return batteryTitle(v.slice(8));
 if(v.startsWith('bloco:'))return quizDailyBlocks().find(x=>'bloco:'+x.id===v)?.label||'Estudo de hoje';
 if(v.startsWith('coach:'))return coachTitle(v.slice(6));
 if(v==='dia')return 'Questões do dia';
 if(/^leg\d+$/.test(v))return 'Legislação · '+v.slice(3).split('').join('.');
 return isMini(v)?miniTitle(v):'Última lista';
}
let studioDraftHold=null,studioQuestionOverride=false;
function studioOpenQuiz(v,scroll=true){
 if(v==='revision-home'){go('Flashcards');return}
 if(v.startsWith('revision-new:')){openRevision(v.slice(13));return}
 const draft=studioDraftFor(v),a=studioIsExpired(draft)?null:draft;
 page='Questões';quizTopic=v;bankDifficulty=a?.difficulty||'Todas';quizCatalogExpanded=false;
 quizChoice='';quizCurrent=null;quizFeedback=null;quizGuess=false;questionClockId=null;questionStarted=0;studioDraftHold=null;
 const pool=quizScope();
 if(a?.current&&pool.some(q=>q.id===a.current)){
  quizCurrent=a.current;quizChoice=a.choice||'';quizGuess=!!a.guess;
  const attempt=(s.quizAttempts||[]).findLast(x=>x.id===a.current&&(studioDurableList(v)||x.date===today()));
  if(attempt){quizChoice=attempt.choice||'';quizGuess=!!attempt.guess;quizFeedback={ok:!!attempt.ok,blank:!!attempt.blank,guess:!!attempt.guess}}
 }else if(a?.current&&!v.startsWith('personal:'))studioDraftHold=v;
 render();if(scroll)focusQuizActive();
}
function studioResumeQuiz(scroll=true){let a=studioLastQuiz(),v=studioIsExpired(a)?'dia':a.list;if(v.startsWith('personal:')&&!s.baseSimulations?.[v.slice(9)])v='dia';studioOpenQuiz(v,scroll)}
function studioRememberActivity(){
 if(!appReady||!['Questões','Flashcards'].includes(page))return;
 if(page==='Flashcards'){const a={page,date:today(),filter:revisionFilter};if(JSON.stringify(s.lastActivity)!==JSON.stringify(a)){s.lastActivity=a;save()}return}
 const a={page,date:today(),list:quizTopic,current:quizCurrent,choice:quizChoice,guess:quizGuess,feedback:quizFeedback,difficulty:bankDifficulty};
 if(studioDraftHold===quizTopic&&!studioQuestionOverride){return}
 studioDraftHold=null;s.quizDrafts??={};
 if(JSON.stringify(s.quizDrafts[quizTopic])!==JSON.stringify(a)||JSON.stringify(s.lastQuizActivity)!==JSON.stringify(a)||JSON.stringify(s.lastActivity)!==JSON.stringify(a)){
  s.quizDrafts[quizTopic]=a;s.lastQuizActivity=a;s.lastActivity=a;save();
 }
}
function studioInstall(){
 pages.push('Configurações');pageNames.Desempenho='Evolução';s.studioLayoutVersion=34;
 // Migrate the single old saved position in memory. The old persisted value is never deleted.
 const old=studioDraft(s.lastActivity);if(old&&!s.lastQuizActivity)s.lastQuizActivity=old;
 if(old){s.quizDrafts??={};s.quizDrafts[old.list]??=old}
 rememberActivity=studioRememberActivity;
 quizSet=v=>studioOpenQuiz(v,true);
 resumeActivity=()=>{const a=s.lastActivity;if(a?.page==='Flashcards'){page='Flashcards';revisionFilter=a.filter||'Todos';fcShown=false;render()}else if(studioLastQuiz())studioResumeQuiz(false);else render()};
 go=p=>{if(!pages.includes(p))return;if(p==='Questões'){studioResumeQuiz();return}page=p;render();window.scrollTo?.(0,0)};
 const originalSelect=quizSelect,originalNext=quizNext,originalDifficulty=changeDifficulty,originalSubmit=quizSubmit;
 function intentional(fn,...args){studioQuestionOverride=true;studioDraftHold=null;try{return fn(...args)}finally{studioQuestionOverride=false}}
 quizSelect=v=>intentional(originalSelect,v);quizNext=()=>intentional(originalNext);changeDifficulty=v=>intentional(originalDifficulty,v);quizSubmit=(blank=false)=>intentional(originalSubmit,blank);
}
function studioHome(){
 const d=today(),snap=revisionSnapshot(),daily=revisionDailyStatus(snap),dues=snap.rows.filter(r=>r.due&&r.poolSize),units=baseUnits(),covered=units.filter(baseCovered).length;
 const attempts=(s.quizAttempts||[]).filter(a=>a.date===d),sessions=(s.sessions||[]).filter(a=>a.date===d),safe=attempts.filter(a=>a.ok&&!a.guess).length,answered=Math.max(attempts.length,sum(sessions,'total'));
 const studyMin=sum(sessions,'minutes')+Math.round(sum(attempts,'activeSeconds')/60),goal=cap(d),pctTime=goal?Math.min(100,Math.round(studyMin/goal*100)):0;
 const allRows=taskRows(),tasks=allRows.filter(r=>r.id!=='revision'),day=splitDay(d),isSim=day===3||day===6,isOld=day===0;
 const fixed=!!s.days[d]?.fixedStudy,blocks=finalMode()?[]:fixed?(s.studyBlocks?.[d]||[]):s.plan.filter(p=>p.date===d&&!p.review);
 const pending=tasks.find(r=>!r.done&&r.action),a=studioLastQuiz(),resume=a&&!studioIsExpired(a)&&(a.current||(a.list.startsWith('personal:')&&s.baseSimulations?.[a.list.slice(9)]&&examAttempts(a.list.slice(9),baseQuizList(a.list.slice(9))).size<s.baseSimulations[a.list.slice(9)].ids.length));
 const sim=Object.entries(s.baseSimulations||{}).find(([k,e])=>e.week===baseWeek()&&e.kind===(day===3?'pl':'esp'));
 const simDone=!!(sim&&baseQuizList(sim[0]).length&&examAttempts(sim[0],baseQuizList(sim[0])).size===sim[1].ids.length);
 const todoCount=tasks.length+(daily.total?1:0)+(isSim?1:0),doneCount=tasks.filter(r=>r.done).length+(daily.total&&daily.done===daily.total?1:0)+(isSim&&simDone?1:0),progress=todoCount?Math.round(doneCount/todoCount*100):0;
 let heroTitle=pending?pending.title:isSim&&!simDone?'Simulado de '+(day===3?'Português e Legislação':'Conhecimentos Específicos'):daily.done<daily.total?'Revisão por questões':isOld?'Prova antiga da FURB':'Tarefas de hoje em dia';
 let heroDetail=pending?pending.detail:isSim&&!simDone?(day===6?'Até 30 questões de Conhecimentos Específicos':'30 questões dos assuntos já estudados'):daily.done<daily.total?daily.done+' de '+daily.total+' questões de revisão · até 10':isOld?'Domingo é dia de prova antiga.':'Consulte sua evolução ou pratique outro assunto.';
 let heroAction=pending?pending.action:isSim&&!simDone?"go('Simulados')":daily.done<daily.total?"openRevision('day')":isOld?"go('Simulados')":"go('Desempenho')";
 let weekday=new Date(d+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 const metric=(name,value,hint,icon)=>'<div class="studio-metric card"><div class="studio-metric-head"><span>'+name+'</span><span class="studio-metric-icon">'+studioIcon(icon)+'</span></div><strong>'+value+'</strong><small>'+hint+'</small></div>';
 const btn=(action,label,primary=false)=>'<button '+(primary?'class="primary" ':'')+'onclick="'+action+'">'+label+'</button>';
 const rows=tasks.map(r=>{
  const b=blocks.find(b=>b.id===r.id),t=b&&topic(b.topic),pool=b?bankPool(b.topic,b.legSection):[],ids=b?blockQuestionIds(b):[],answerCount=ids.filter(id=>attempts.some(q=>originalQuestion(q.id)===id)).length;
  return '<article class="studio-task '+(r.done?'is-done':'')+'"><div class="studio-task-main"><span class="studio-task-mark">'+studioIcon(r.done?'check':'book')+'</span><div><small>'+esc(t?.subject||'Prática')+'</small><h3>'+esc(r.title)+'</h3><p>'+esc(r.detail)+(b?' · '+pool.length+' no banco':'')+'</p></div></div>'+(b?'<details class="studio-theory"><summary>Teoria e resumo de apoio</summary>'+theoryDetails(b.topic,b.legSection)+cheatSheet(b.topic,b.legSection,'studio:'+b.id)+'</details>':'')+'<div class="studio-task-actions">'+(r.done?'<span class="studio-good">Concluído</span>':r.action?btn(r.action,answerCount&&answerCount===ids.length?'Ver questões respondidas':answerCount?'Continuar questões':'Praticar '+(ids.length===1?'1 questão':ids.length?ids.length+' questões':'questões'),true):'<small>Banco não disponível</small>')+(b&&!r.done?btn((fixed?'finishStudyBlock':'completePlan')+'(\''+b.id+'\')','Concluir assunto'):'')+'</div></article>'
 }).join('');
 const planPanel='<section class="card studio-panel"><div class="studio-section-head"><div><h2>Plano de hoje</h2><small>Conteúdo novo e exercícios</small></div><span class="tag">'+tasks.filter(r=>r.done).length+'/'+tasks.length+'</span></div>'+(rows||'<div class="studio-empty">'+(isSim?'Hoje o foco é o simulado.':isOld?'Hoje o foco é a prova antiga.':'Nenhum conteúdo novo planejado para hoje.')+'</div>')+'<div class="studio-panel-foot">'+btn("go('Ciclos')",'Ver ciclo')+btn("go('Edital')",'Confirmar conteúdos')+'</div></section>';
 const reviewPanel='<section class="card studio-panel"><div class="studio-section-head"><div><h2>Revisões pendentes</h2><small>Erros, chutes e conteúdos anteriores</small></div><span class="tag">'+dues.length+' assuntos</span></div><div class="studio-review-meter"><div><strong>'+daily.done+'/'+daily.total+'</strong><small>Questões da revisão diária</small></div><progress value="'+daily.done+'" max="'+(daily.total||1)+'"></progress></div>'+dues.slice(0,4).map(r=>'<button class="studio-review-row" data-rev-group="'+esc(r.key)+'" onclick="openRevision(this.dataset.revGroup)"><span class="studio-review-dot '+(r.needs?'needs':'')+'"></span><span><strong>'+esc(r.title)+'</strong><small>'+esc(r.subject)+' · '+r.poolSize+' questões</small></span><span class="studio-row-arrow">'+studioIcon('arrow')+'</span></button>').join('')+(!dues.length?'<p class="studio-empty">Nenhuma revisão vencida neste momento.</p>':'')+'<div class="studio-panel-foot">'+(daily.done<daily.total?revisionButton('day',daily.done?'Continuar revisão':'Começar revisão'):'')+btn("go('Flashcards')",'Ver todos os assuntos')+'</div></section>';
 const nextday=day<=3?'Quarta-feira':'Sábado',nexttitle=nextday==='Quarta-feira'?'Português e Legislação':'Conhecimentos Específicos';
 return '<div class="studio-home"><div class="studio-page-head"><div><div class="studio-heading-date">'+esc(weekday)+'</div><h1>Hoje</h1><p>Seu plano de estudos, em um só lugar.</p></div><label class="studio-time-control">Tempo disponível<select onchange="setDailyTime(this.value)">'+[...new Set([60,120,180,210,240,360,goal])].sort((a,b)=>a-b).map(v=>'<option value="'+v+'" '+(v===goal?'selected':'')+'>'+studioMinutes(v)+'</option>').join('')+'</select></label></div><section class="studio-hero"><div class="studio-hero-content"><div class="studio-eyeline"><span></span> PRÓXIMO PASSO</div><h2>'+esc(heroTitle)+'</h2><p>'+esc(heroDetail)+'</p><div class="studio-hero-actions">'+btn(heroAction,pending?'Abrir tarefa':isSim&&!simDone?'Abrir simulado':daily.done<daily.total?'Revisar agora':'Abrir',true)+(resume?btn("studioResumeQuiz()",'Continuar de onde parei'):'')+'</div></div><div class="studio-ring-wrap"><div class="studio-ring" style="--completion:'+progress+'%"><div><strong>'+progress+'%</strong><small>do dia</small></div></div><div><strong>'+doneCount+' de '+todoCount+' tarefas</strong><small>Concluídas hoje</small></div></div></section><div class="studio-metrics">'+metric('Tempo estudado',studioMinutes(studyMin),goal?pctTime+'% da meta de '+studioMinutes(goal):'Sem meta de tempo','clock')+metric('Questões respondidas',answered,safe+' '+(safe===1?'acerto seguro online':'acertos seguros online'),'book')+metric('Revisões pendentes',dues.length,daily.done+'/'+daily.total+' questões da revisão diária','refresh')+'</div><div class="studio-two">'+planPanel+reviewPanel+'</div><div class="studio-two studio-bottom-panels"><section class="card studio-panel"><div class="studio-section-head"><h2>Cobertura do edital</h2>'+studioIcon('target')+'</div><div class="studio-coverage"><strong>'+covered+'<small> / '+units.length+'</small></strong><span>assuntos estudados</span></div><progress value="'+covered+'" max="'+(units.length||1)+'"></progress><div class="studio-panel-foot">'+btn("go('Cobertura')",'Ver banco e cobertura')+'</div></section><section class="card studio-panel"><div class="studio-section-head"><h2>'+((isSim&& !simDone)?'Simulado de hoje':'Próximos simulados')+'</h2>'+studioIcon('clipboard')+'</div><h3>'+nexttitle+'</h3><p>'+nextday+' · 30 questões'+(nextday==='Quarta-feira'?' (15 + 15)':'')+'</p><small>Domingo: prova antiga da banca para imprimir.</small><div class="studio-panel-foot">'+btn("go('Simulados')",'Abrir simulados')+'</div></section></div>'+(!privateBankCount?'<div class="studio-bank-notice"><div><strong>Banco privado não encontrado neste dispositivo</strong><small>Importe seu JSON para carregar as questões das apostilas; o histórico permanece salvo.</small></div>'+btn("go('Cobertura')",'Conferir banco')+'</div>':'')+'</div>';
}
function studioSettings(){
 const groups=[['Planejamento',[['Ciclos','Organizar os estudos e replanejar'],['Calendário','Ver tarefas por data'],['Edital','Marcar assuntos estudados'],['Minha rotina','Tempo disponível e dias de descanso'],['Cobertura','Banco e cobertura por tópico']]],['Ferramentas de estudo',[['Macetes','Resumo de regras e estratégias'],['Glossário','Definições de termos'],['Materiais','Biblioteca e referências'],['Revisões','Calendário de revisão espaçada'],['Caderno de erros','Histórico e classificação dos erros'],['Raio-X','Diagnóstico de desempenho']]],['Dados e aplicativo',[['Backup','Backup, restauração e sincronização']]]];
 return heading('Configurações','Ferramentas extras, planejamento e seus dados.')+groups.map(([name,items])=>'<section class="card studio-panel"><h2>'+name+'</h2><div class="studio-settings-grid">'+items.map(([p,sub])=>'<button class="studio-settings-item" data-page="'+esc(p)+'" onclick="go(this.dataset.page)"><div class="studio-metric-icon">'+studioIcon(studioIcons[p])+'</div><span><strong>'+esc(pageNames[p]||p)+'</strong><small>'+esc(sub)+'</small></span>'+studioIcon('arrow')+'</button>').join('')+'</div></section>').join('')+finalPanel()+'<div class="card"><h2>Modo foco e aplicativo</h2><div class="line"><button onclick="toggleFocus()">'+(s.focusMode?'Desativar':'Ativar')+' modo foco</button><button onclick="installApp()">Instalar app</button></div></div>'+bankImportPanel()+'<div class="card"><h2>Backup antes da atualização</h2><p>A primeira abertura guarda uma cópia do progresso anterior neste navegador. O banco privado continua no armazenamento original.</p><div class="line"><button onclick="studioExportBefore()">Baixar cópia anterior</button><button onclick="studioExportBank()">Exportar banco privado</button><button onclick="go(\'Backup\')">Backup atual e nuvem</button></div></div>'+splitSchedulePanel();
}
