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
 const daily=revisionDailyStatus(),dues=daily.total-daily.done,units=baseUnits(),covered=units.filter(baseCovered).length;
 const links=['Início','Questões','Flashcards','Caderno de erros','Simulados','Desempenho'];
 const active=p=>p===page||(p==='Configurações'&&!links.includes(page));
 const navItem=(p,mobile=false)=>'<button type="button" class="'+(active(p)?'active ':'')+(mobile?'studio-mobile-item':'studio-nav-item')+'" data-page="'+esc(p)+'" onclick="go(this.dataset.page)" '+(active(p)?'aria-current="page"':'')+'>'+studioIcon(studioIcons[p])+'<span>'+esc(mobile&&p==='Caderno de erros'?'Erros':pageNames[p]||p)+'</span>'+(!mobile&&p==='Flashcards'&&dues?'<b class="studio-nav-count" title="Questões restantes na revisão de hoje">'+dues+'</b>':'')+'</button>';
 $('nav').innerHTML=links.map(p=>navItem(p)).join('');
 $('studio-side-bottom').innerHTML='<button class="studio-side-progress" onclick="go(\'Edital\')"><span>Edital estudado <strong>'+covered+'/'+units.length+'</strong></span><progress value="'+covered+'" max="'+(units.length||1)+'"></progress><small>São Francisco do Sul · FURB</small></button>'+navItem('Configurações');
 $('mobile').innerHTML=links.map(p=>navItem(p,true)).join('');
 document.body.dataset.page=page;
}
function studioTopbar(){
 const label=pageNames[page]||page,extra=!['Início','Questões','Flashcards','Caderno de erros','Simulados','Desempenho','Configurações'].includes(page);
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
 top5Install();
 strategyInstall();
 retentionInstall();
 dominioInstall();
 retaInstall();
 if(new URLSearchParams(location.search).get('lista')==='revisao')page='Flashcards';
 if(new URLSearchParams(location.search).get('lista')==='erros')page='Caderno de erros';
}
function studioHome(){
 if(top5Active())return strategyHome();
 const d=today(),snap=revisionSnapshot(),daily=revisionDailyStatus(snap),dues=snap.rows.filter(r=>r.due&&r.poolSize),units=baseUnits(),covered=units.filter(baseCovered).length;
 const attempts=(s.quizAttempts||[]).filter(a=>a.date===d),sessions=(s.sessions||[]).filter(a=>a.date===d),safe=attempts.filter(a=>a.ok&&!a.guess).length,answered=Math.max(attempts.length,sum(sessions,'total'));
 const studyMin=sum(sessions,'minutes')+Math.round(sum(attempts,'activeSeconds')/60),goal=cap(d),pctTime=goal?Math.min(100,Math.round(studyMin/goal*100)):0;
 const allRows=taskRows(),tasks=allRows.filter(r=>r.id!=='revision'),day=splitDay(d),isSim=!top5Active()&&(day===3||day===6),isOld=day===0;
 const fixed=!!s.days[d]?.fixedStudy,blocks=finalMode()?[]:fixed?(s.studyBlocks?.[d]||[]):s.plan.filter(p=>p.date===d&&!p.review);
 const pending=tasks.find(r=>!r.done&&r.action),a=studioLastQuiz(),resume=a&&!studioIsExpired(a)&&(a.current||(a.list.startsWith('personal:')&&s.baseSimulations?.[a.list.slice(9)]&&examAttempts(a.list.slice(9),baseQuizList(a.list.slice(9))).size<s.baseSimulations[a.list.slice(9)].ids.length));
 const sim=Object.entries(s.baseSimulations||{}).find(([k,e])=>e.week===baseWeek()&&e.kind===(day===3?'pl':'esp'));
 const simDone=!!(sim&&baseQuizList(sim[0]).length&&examAttempts(sim[0],baseQuizList(sim[0])).size===sim[1].ids.length);
 const todoCount=tasks.length+(daily.total?1:0)+(isSim?1:0),doneCount=tasks.filter(r=>r.done).length+(daily.total&&daily.done===daily.total?1:0)+(isSim&&simDone?1:0),progress=todoCount?Math.round(doneCount/todoCount*100):0;
 let heroTitle=pending?pending.title:isSim&&!simDone?'Simulado de '+(day===3?'Português e Legislação':'Conhecimentos Específicos'):daily.done<daily.total?'Revisão por questões':isOld?'Prova antiga da FURB':'Tarefas de hoje em dia';
 let heroDetail=pending?pending.detail:isSim&&!simDone?(day===6?'Até 30 questões de Conhecimentos Específicos':'30 questões dos assuntos já estudados'):daily.done<daily.total?daily.done+' de '+daily.total+' questões de revisão · até 10':isOld?'Domingo é dia de prova antiga.':'Consulte sua evolução ou pratique outro assunto.';
 let heroAction=pending?pending.action:isSim&&!simDone?"go('Simulados')":daily.done<daily.total?"openRevision('day')":isOld?"go('Simulados')":"go('Desempenho')";
 if(top5Active()&&goal>0){
 const plan=top5DailyTargets(),esp=plan.rows.find(r=>r.g==='esp'),slot=day===3?1:day===6?2:0,entry=slot&&top5SimEntries().find(([k,e])=>e.slot===slot);
 if(slot&&(!entry||!examProgress(entry[0]).finished)){heroTitle='Simulado completo de hoje';heroDetail='50 questões · todos os pesos do edital · respostas salvas';heroAction="go('Simulados')"}
 else if(esp.done<esp.target&&!pending?.topic?.startsWith('furb-')){heroTitle='Conhecimentos específicos';heroDetail=esp.done+'/'+esp.target+' questões da meta de hoje';heroAction="top5Train('esp')"}
 else if(esp.done<esp.target&&pending?.topic&&splitGroup(pending.topic)!=='esp'){heroTitle='Conhecimentos específicos';heroDetail=esp.done+'/'+esp.target+' questões da meta de hoje';heroAction="top5Train('esp')"}
 }
 let weekday=new Date(d+'T12:00:00').toLocaleDateString('pt-BR',{weekday:'long',day:'numeric',month:'long'});
 const metric=(name,value,hint,icon)=>'<div class="studio-metric card"><div class="studio-metric-head"><span>'+name+'</span><span class="studio-metric-icon">'+studioIcon(icon)+'</span></div><strong>'+value+'</strong><small>'+hint+'</small></div>';
 const btn=(action,label,primary=false)=>'<button '+(primary?'class="primary" ':'')+'onclick="'+action+'">'+label+'</button>';
 const rows=tasks.map(r=>{
  const b=blocks.find(b=>b.id===r.id),t=b&&topic(b.topic),pool=b?bankPool(b.topic,b.legSection):[],ids=b?blockQuestionIds(b):[],answerCount=ids.filter(id=>attempts.some(q=>originalQuestion(q.id)===id)).length;
  return '<article class="studio-task '+(r.done?'is-done':'')+'"><div class="studio-task-main"><span class="studio-task-mark">'+studioIcon(r.done?'check':'book')+'</span><div><small>'+esc(t?.subject||'Prática')+'</small><h3>'+esc(r.title)+'</h3><p>'+esc(r.detail)+(b?' · '+pool.length+' no banco':'')+'</p></div></div>'+(b?'<details class="studio-theory"><summary>Teoria e resumo de apoio</summary>'+theoryDetails(b.topic,b.legSection)+cheatSheet(b.topic,b.legSection,'studio:'+b.id)+'</details>':'')+'<div class="studio-task-actions">'+(r.done?'<span class="studio-good">Concluído</span>':r.action?btn(r.action,answerCount&&answerCount===ids.length?'Ver questões respondidas':answerCount?'Continuar questões':'Praticar '+(ids.length===1?'1 questão':ids.length?ids.length+' questões':'questões'),true):'<small>Banco não disponível</small>')+(b&&!r.done?btn((fixed?'finishStudyBlock':'completePlan')+'(\''+b.id+'\')','Concluir assunto'):'')+'</div></article>'
 }).join('');
 const planPanel='<section class="card studio-panel"><div class="studio-section-head"><div><h2>Plano de hoje</h2><small>Conteúdo novo e exercícios</small></div><span class="tag">'+tasks.filter(r=>r.done).length+'/'+tasks.length+'</span></div>'+(rows||'<div class="studio-empty">'+(isSim?'Hoje o foco é o simulado.':isOld?'Hoje o foco é a prova antiga.':'Nenhum conteúdo novo planejado para hoje.')+'</div>')+'<div class="studio-panel-foot">'+btn("go('Ciclos')",'Ver ciclo')+btn("go('Edital')",'Confirmar conteúdos')+'</div></section>';
 const reviewPanel=reviewDailyCard(daily,true);
 const nextday=day<=3?'Quarta-feira':'Sábado',nexttitle=top5Active()?'Simulado completo':nextday==='Quarta-feira'?'Português e Legislação':'Conhecimentos Específicos';
 return '<div class="studio-home"><div class="studio-page-head"><div><div class="studio-heading-date">'+esc(weekday)+'</div><h1>Hoje</h1><p>Seu plano de estudos, em um só lugar.</p></div><label class="studio-time-control">Tempo disponível<select onchange="setDailyTime(this.value)">'+[...new Set([60,120,180,210,240,360,goal])].sort((a,b)=>a-b).map(v=>'<option value="'+v+'" '+(v===goal?'selected':'')+'>'+studioMinutes(v)+'</option>').join('')+'</select></label></div><section class="studio-hero"><div class="studio-hero-content"><div class="studio-eyeline"><span></span> PRÓXIMO PASSO</div><h2>'+esc(heroTitle)+'</h2><p>'+esc(heroDetail)+'</p><div class="studio-hero-actions">'+btn(heroAction,pending?'Abrir tarefa':isSim&&!simDone?'Abrir simulado':daily.done<daily.total?'Revisar agora':'Abrir',true)+(resume?btn("studioResumeQuiz()",'Continuar de onde parei'):'')+'</div></div><div class="studio-ring-wrap"><div class="studio-ring" style="--completion:'+progress+'%"><div><strong>'+progress+'%</strong><small>do dia</small></div></div><div><strong>'+doneCount+' de '+todoCount+' tarefas</strong><small>Concluídas hoje</small></div></div></section><div class="studio-metrics">'+metric('Tempo estudado',studioMinutes(studyMin),goal?pctTime+'% da meta de '+studioMinutes(goal):'Sem meta de tempo','clock')+metric('Questões respondidas',answered,safe+' '+(safe===1?'acerto seguro online':'acertos seguros online'),'book')+metric('Revisões pendentes',dues.length,daily.done+'/'+daily.total+' questões da revisão diária','refresh')+'</div>'+top5HomePanel()+'<div class="studio-two">'+planPanel+reviewPanel+'</div><div class="studio-two studio-bottom-panels"><section class="card studio-panel"><div class="studio-section-head"><h2>Cobertura do edital</h2>'+studioIcon('target')+'</div><div class="studio-coverage"><strong>'+covered+'<small> / '+units.length+'</small></strong><span>assuntos estudados</span></div><progress value="'+covered+'" max="'+(units.length||1)+'"></progress><div class="studio-panel-foot">'+btn("go('Cobertura')",'Ver banco e cobertura')+'</div></section><section class="card studio-panel"><div class="studio-section-head"><h2>'+((isSim&& !simDone)?'Simulado de hoje':'Próximos simulados')+'</h2>'+studioIcon('clipboard')+'</div><h3>'+nexttitle+'</h3><p>'+nextday+(top5Active()?' · 50 questões': ' · 30 questões'+(nextday==='Quarta-feira'?' (15 + 15)':''))+'</p><small>Domingo: prova antiga da banca (opcional).</small><div class="studio-panel-foot">'+btn("go('Simulados')",'Abrir simulados')+'</div></section></div>'+(!privateBankCount?'<div class="studio-bank-notice"><div><strong>Banco privado não encontrado neste dispositivo</strong><small>Importe seu JSON para carregar as questões das apostilas; o histórico permanece salvo.</small></div>'+btn("go('Cobertura')",'Conferir banco')+'</div>':'')+'</div>';
}
function studioSettings(){
 const groups=[['Planejamento',[['Domínio','Roteiros: o que precisa saber'],['Ciclos','Organizar os estudos e replanejar'],['Calendário','Ver tarefas por data'],['Edital','Marcar assuntos estudados'],['Minha rotina','Tempo disponível e dias de descanso'],['Cobertura','Banco e cobertura por tópico']]],['Ferramentas de estudo',[['Macetes','Resumo de regras e estratégias'],['Glossário','Definições de termos'],['Materiais','Biblioteca e referências'],['Revisões','Calendário de revisão espaçada'],['Caderno de erros','Histórico e classificação dos erros'],['Raio-X','Diagnóstico de desempenho']]],['Dados e aplicativo',[['Backup','Backup, restauração e sincronização']]]];
 return heading('Configurações','Ferramentas extras, planejamento e seus dados.')+groups.map(([name,items])=>'<section class="card studio-panel"><h2>'+name+'</h2><div class="studio-settings-grid">'+items.map(([p,sub])=>'<button class="studio-settings-item" data-page="'+esc(p)+'" onclick="go(this.dataset.page)"><div class="studio-metric-icon">'+studioIcon(studioIcons[p])+'</div><span><strong>'+esc(pageNames[p]||p)+'</strong><small>'+esc(sub)+'</small></span>'+studioIcon('arrow')+'</button>').join('')+'</div></section>').join('')+finalPanel()+'<div class="card"><h2>Modo foco e aplicativo</h2><div class="line"><button onclick="toggleFocus()">'+(s.focusMode?'Desativar':'Ativar')+' modo foco</button><button onclick="installApp()">Instalar app</button></div></div>'+bankImportPanel()+'<div class="card"><h2>Backup antes da atualização</h2><p>A primeira abertura guarda uma cópia do progresso anterior neste navegador. O banco privado continua no armazenamento original.</p><div class="line"><button onclick="studioExportBefore()">Baixar cópia anterior</button><button onclick="studioExportBank()">Exportar banco privado</button><button onclick="go(\'Backup\')">Backup atual e nuvem</button></div></div>'+splitSchedulePanel();
}


/* Operação TOP 5 — 20/12/2026 a 23/01/2027. Utiliza o histórico e o banco existentes. */
const top5Rules=[['pt','Português',10,15],['rlm','Raciocínio lógico',5,15],['leg','Legislação municipal',10,15],['esp','Conhecimentos específicos',25,25]];
const finalGoal={min:9.30,stretch:9.50,targets:{pt:9,rlm:4,leg:9,esp:24},share:{pt:.10,rlm:.05,leg:.25,esp:.60},milestones:[['2027-01-03',7.00],['2027-01-10',8.00],['2027-01-17',8.80],['2027-01-23',9.30]]};
function finalGap(goal,score){return Math.max(0,Math.round((goal-score)*100)/100)}
function finalFullResults(){
 return Object.entries(s.baseSimulations||{}).filter(([,e])=>e.kind==='full').map(([token,e])=>{
  const list=baseQuizList(token),attempts=examAttempts(token,list),v=top5Score(list,attempts);
  return {...v,token,date:[...attempts.values()].map(a=>a.date||e.date).sort().at(-1)||e.date,fresh:Number.isInteger(e.freshCount)?e.freshCount:null};
 }).filter(v=>v.valid).sort((a,b)=>a.date.localeCompare(b.date)||a.token.localeCompare(b.token,undefined,{numeric:true}));
}
function finalMilestone(d=today()){return finalGoal.milestones.find(([date])=>date>=d)||finalGoal.milestones.at(-1)}
function finalAllocate(total){
 const exact=top5Rules.map(([g])=>total*finalGoal.share[g]),n=exact.map(Math.floor);
 const order=[0,1,2,3].sort((a,b)=>(exact[b]-n[b])-(exact[a]-n[a])||finalGoal.share[top5Rules[b][0]]-finalGoal.share[top5Rules[a][0]]);
 const remaining=total-n.reduce((x,y)=>x+y,0);
 for(let i=0;i<remaining;i++)n[order[i]]++;
 return n;
}
function finalDiagnostic(){
 const pending=Object.entries(s.baseSimulations||{}).filter(([,e])=>e.kind==='full').sort((a,b)=>b[0].localeCompare(a[0],undefined,{numeric:true})).find(([k])=>!examProgress(k).finished);
 if(pending){baseOpenQuiz(pending[0]);return}
 const entries=top5SimEntries(),slot=[1,2].find(v=>!entries.some(([,e])=>e.slot===v));if(slot){top5Full(slot);return}go('Simulados');
}
function finalGoalPanel(){
 const records=finalFullResults(),last=records.at(-1),recent=records.slice(-3),[due,weekly]=finalMilestone(),streak=recent.filter(v=>v.safe>=finalGoal.min-1e-8&&v.fresh===50).length;
 const rows=top5Rules.map(([g,label,n,w])=>{const found=last?.rows.find(r=>r.g===g),target=finalGoal.targets[g];return {g,label,n,w,target,found,gap:found?finalGap(target*w/100,found.safe*w/100):null}}).sort((a,b)=>(b.gap??0)-(a.gap??0)||finalGoal.share[b.g]-finalGoal.share[a.g]);
 const goalRows=rows.map(r=>'<div class="final-goal-subject"><div class="line between"><strong>'+esc(r.label)+'</strong><span class="tag">Meta '+r.target+'/'+r.n+'</span></div><progress max="'+r.n+'" value="'+(r.found?.safe||0)+'" aria-label="Acertos seguros em '+esc(r.label)+'"></progress><div class="line between"><small>'+(r.found?r.found.safe+'/'+r.n+' seguros · '+top5Fmt(r.gap)+' ponto(s) a recuperar':'Ainda sem diagnóstico completo')+'</small><button data-g="'+r.g+'" onclick="dominioOpenGroup(this.dataset.g)">Abrir roteiro</button></div></div>').join('');
 const milestones=finalGoal.milestones.map(([date,goal])=>{const achieved=records.filter(v=>v.date<=date).some(v=>v.safe>=goal-1e-8),current=date===due;return '<div class="final-goal-week '+(current?'current':'')+'"><small>'+fmt(date)+'</small><strong>'+top5Fmt(goal)+'</strong><span class="'+(achieved?'studio-good':'')+'">'+(achieved?'Atingida':date<today()?'Prazo passou':current?'Meta atual':'Próxima')+'</span></div>'}).join('');
 const history=recent.length?recent.map(v=>'<div class="item line between"><div><strong>'+fmt(v.date)+' · '+top5Fmt(v.score)+'/10</strong><br><small>'+top5Fmt(v.safe)+' seguros · '+(v.fresh===null?'ineditismo não registrado':v.fresh+'/50 não registradas como vistas na geração')+'</small></div><button data-token="'+esc(v.token)+'" onclick="baseOpenQuiz(this.dataset.token)">Resultado</button></div>').join(''):'<p class="muted">Nenhum simulado completo finalizado. A primeira prova de 50 questões será a referência.</p>';
 return '<section class="card studio-panel final-goal" id="final-goal"><div class="studio-section-head"><div><h2>Operação TOP 5 · reta final</h2><small>Meta de treino ponderada · edital 001/2026</small></div><span class="tag">24/01</span></div><div class="final-goal-metrics"><div><small>Objetivo</small><strong>9,30–9,50</strong><small>de 10 pontos</small></div><div><small>Último simulado</small><strong>'+(last?top5Fmt(last.score):'—')+'</strong><small>'+(last?top5Fmt(last.safe)+' sem chute':'Faça o diagnóstico')+'</small></div><div><small>Faltam para 9,30</small><strong>'+(last?top5Fmt(finalGap(finalGoal.min,last.safe)):'—')+'</strong><small>em pontos seguros</small></div></div><div class="line between"><strong>Meta até '+fmt(due)+': '+top5Fmt(weekly)+'</strong><small>Meta intermediária, não previsão</small></div><progress max="10" value="'+(last?last.safe:0)+'"></progress><div class="final-goal-weeks">'+milestones+'</div><div class="studio-panel-foot"><button class="primary" onclick="finalDiagnostic()">'+(last?'Abrir próximo simulado':'Fazer diagnóstico de 50 questões')+'</button><button onclick="go(\'Simulados\')">Simulados e histórico</button></div><p class="final-goal-summary"><strong>24/25</strong> Específicos · <strong>9/10</strong> Legislação · <strong>9/10</strong> Português · <strong>4/5</strong> RLM</p><details><summary><strong>Metas e lacunas por matéria</strong></summary><small>46 acertos de referência = 9,30. Ordem abaixo prioriza os pontos seguros que faltam.</small>'+goalRows+'</details><details><summary><strong>Consistência: '+streak+'/3 últimos simulados com 9,30 seguros e 50 questões não registradas como vistas na geração</strong></summary>'+history+'<small>Questões repetidas ou ineditismo não registrado não contam para este indicador. A dificuldade do banco pode diferir da prova; isso não estima chance de aprovação.</small></details><small>9,30–9,50 é um alvo de preparação, não uma nota de corte confirmada. Sem dados de classificação futuros não existe garantia de 80% de aprovação.</small></section>';
}
function top5Active(d=today()){return d>='2026-12-20'&&d<exam}
function top5Fmt(n){return n.toFixed(2).replace('.',',')}
function top5Week(){return today()==='2026-12-20'?'2026-12-21':baseWeek()}
function top5SimEntries(week=top5Week()){return Object.entries(s.baseSimulations||{}).filter(([k,e])=>e.kind==='full'&&e.week===week)}
function top5Available(){return allBase().filter(q=>q.options?.length===5&&/^[A-E]$/.test(q.key))}
function top5Full(slot){
 if(slot!==1&&slot!==2)return;
 const existing=top5SimEntries().find(([k,e])=>e.slot===slot);
 if(existing){baseOpenQuiz(existing[0]);return}
 if(!top5Active())return;
 const pool=top5Available(),h=bankHistory(),chosen=[],missing=[],seen=new Set(h.keys());let freshCount=0;
 for(const a of s.quizAttempts||[])seen.add(a.baseQuestion||originalQuestion(a.id));
 for(const e of Object.values(s.baseSimulations||{}))for(const id of e.ids||[])seen.add(id);
 for(const b of Object.values(s.revisionBatches||{}))for(const x of b.items||[])seen.add(x.id);
 for(const c of s.cards||[])if(c.quizId)seen.add(c.quizId);
 for(const draft of Object.values(s.quizDrafts||{}))if(draft?.current)seen.add(originalQuestion(draft.current));
 const normalize=q=>revisionNormalize(q.stem).replace(/\s+/g,' ').trim(),seenStems=new Set(pool.filter(q=>seen.has(q.id)).map(normalize)),usedStems=new Set();
 for(const [g,label,n] of top5Rules){
  const group=pool.filter(q=>splitGroup(q.topic)===g),unique=(qs)=>{const stems=new Set(usedStems);return qs.filter(q=>{const stem=normalize(q);if(stems.has(stem))return false;stems.add(stem);return true})};
  const fresh=splitTake(unique(group.filter(q=>!seen.has(q.id)&&!seenStems.has(normalize(q)))),n,h);freshCount+=fresh.length;
  fresh.forEach(q=>usedStems.add(normalize(q)));
  const freshIds=new Set(fresh.map(q=>q.id)),extra=splitTake(unique(group.filter(q=>!freshIds.has(q.id))),n-fresh.length,h);
  const part=fresh.concat(extra),chosenIds=new Set(part.map(q=>q.id));
  if(part.length<n)part.push(...splitTake(group.filter(q=>!chosenIds.has(q.id)),n-part.length,h));
  part.forEach(q=>usedStems.add(normalize(q)));
  if(part.length!==n)missing.push(label+': '+part.length+'/'+n);chosen.push(...part)
 }
 if(missing.length){alert('Banco insuficiente para uma prova completa. Importe o banco original.\n'+missing.join('\n'));return}
 if(!confirm('Gerar simulado completo de 50 questões? '+freshCount+'/50 não registradas como vistas na geração; '+(50-freshCount)+' já registradas ou semelhantes. Inclui assuntos ainda não estudados. As questões vêm do banco atual; não é prova oficial.'))return;
 s.baseSimulations??={};let n=1;while(s.baseSimulations[today()+'-'+n])n++;
 const token=today()+'-'+n;
 s.baseSimulations[token]={ids:chosen.map(q=>q.id),date:today(),week:top5Week(),kind:'full',slot,mode:'online',freshCount};
 save();baseOpenQuiz(token);
}
function top5Score(list,latest){
 const rows=top5Rules.map(([g,label,n,w])=>{const qs=list.filter(q=>splitGroup(q.topic)===g),ok=qs.filter(q=>latest.get(q.id)?.ok).length,safe=qs.filter(q=>{const a=latest.get(q.id);return a?.ok&&!a.guess}).length;return {g,label,n,w,total:qs.length,ok,safe,points:ok*w/100}});
 const valid=list.length===50&&latest.size===50&&rows.every(r=>r.total===r.n);
 return {valid,rows,score:sum(rows,'points'),safe:rows.reduce((n,r)=>n+r.safe*r.w/100,0)};
}
function top5ScorePanel(list,latest){
 const v=top5Score(list,latest);if(!v.valid)return '';
 return '<section class="card studio-panel"><h2>Nota ponderada · edital 001/2026</h2><div class="metric">'+top5Fmt(v.score)+' / 10</div><p>'+top5Fmt(v.safe)+' pontos em acertos seguros · '+(v.score>=6?'atingiu o mínimo de 6,00':'abaixo do mínimo de 6,00')+' · meta de treino: 9,30–9,50</p><p><strong>'+top5Fmt(finalGap(finalGoal.min,v.safe))+' ponto(s) seguros até 9,30.</strong> '+(v.safe>=finalGoal.min-1e-8?'Meta de treino atingida.':'Corrija erros e chutes antes de repetir o simulado.')+'</p>'+v.rows.map(r=>'<div class="item"><strong>'+r.label+' · '+r.ok+'/'+r.n+' · '+top5Fmt(r.points)+'/'+top5Fmt(r.n*r.w/100)+'</strong><progress max="'+r.n+'" value="'+r.ok+'"></progress><small>'+r.safe+' seguros · meta '+finalGoal.targets[r.g]+'/'+r.n+' · '+top5Fmt(finalGap(finalGoal.targets[r.g]*r.w/100,r.safe*r.w/100))+' ponto(s) a recuperar</small></div>').join('')+'<small>Nota de treino, não previsão de classificação. <a href="https://concursos.furb.br/informacoes/581" target="_blank" rel="noopener">Edital, item 7.1</a></small></section>';
}
function top5DailyTargets(){
 const d=today(),capacity=cap(d),recent=(s.quizAttempts||[]).filter(a=>!a.study&&a.date>=add(d,-7)&&a.date<d),rate=recent.length?recent.filter(a=>a.ok&&!a.guess).length/recent.length:null;
 const simDay=[3,6].includes(splitDay(d));
 let total=capacity<=0?0:Math.min(40,Math.max(5,Math.round(capacity/5/5)*5));
 if(rate!==null&&rate<.65&&total>0)total=Math.max(5,Math.floor(total*.8/5)*5);
 if(simDay&&capacity>=120)total=50;
 const allocations=simDay&&total===50?[10,5,10,25]:finalAllocate(total);
 const unique=new Map();
 for(const a of s.quizAttempts||[]){if(a.date===d&&a.topic&&strategyTopicOK(a.topic)){const id=a.baseQuestion||originalQuestion(a.id);if(id)unique.set(id,a)}}
 const attempts=[...unique.values()];
 return {total,rate,rows:top5Rules.map(([g,label],i)=>({g,label,target:allocations[i],done:attempts.filter(a=>splitGroup(a.topic)===g).length}))};
}
function top5Train(g){
 if(!top5Active()||!top5Rules.some(r=>r[0]===g))return;
 const group='top5-'+g,d=today();
 const old=Object.entries(revisionBatches()).reverse().find(([k,b])=>b.date===d&&b.group===group&&revisionProgress(k).done<revisionProgress(k).total);
 if(old){quizSet('revision:'+old[0]);return}
 const target=top5DailyTargets().rows.find(r=>r.g===g),limit=Math.min(20,Math.max(1,target.target-target.done));
 const h=bankHistory(),pool=allBase().filter(q=>splitGroup(q.topic)===g);
 const attempted=new Set((s.quizAttempts||[]).filter(a=>a.date===d).map(a=>a.baseQuestion||originalQuestion(a.id)));
 const fresh=pool.filter(q=>!attempted.has(q.id)),chosen=splitTake(fresh,limit,h);
 if(!chosen.length){alert('Não há mais questões inéditas hoje nesta matéria. Confira ou importe o banco em Configurações.');return}
 s.revisionBatches??={};let n=1;while(s.revisionBatches[d+'-'+n])n++;
 const token=d+'-'+n;s.revisionBatches[token]={date:d,group,items:chosen.map(q=>({id:q.id,target:revisionGroup(q)}))};
 save();quizSet('revision:'+token);
}
function top5SimPanel(){
 const entries=top5SimEntries(),available=top5Available(),counts=top5Rules.map(([g,label,n])=>({label,n,have:available.filter(q=>splitGroup(q.topic)===g).length}));
 return '<section class="card studio-panel"><div class="studio-section-head"><h2>Simulados completos · TOP 5</h2><span class="tag">'+entries.filter(([k])=>examProgress(k).finished).length+'/2 na semana</span></div><p>Quarta e sábado · 50 questões · 4 horas · todos os conteúdos, inclusive lacunas.</p><small>'+counts.map(r=>esc(r.label)+': '+r.have+' disponíveis (precisa '+r.n+')').join(' · ')+'</small>'+[1,2].map(slot=>{const entry=entries.find(([k,e])=>e.slot===slot),p=entry&&examProgress(entry[0]),day=add(top5Week(),slot===1?2:5);return '<div class="item"><div class="line between"><strong>'+ (slot===1?'Quarta':'Sábado')+' · '+fmt(day)+'</strong><small>'+(p?p.saved+'/'+p.total+' salvas':'Não iniciado')+'</small></div>'+(entry?'<div class="line"><button class="primary" data-token="'+esc(entry[0])+'" onclick="baseOpenQuiz(this.dataset.token)">'+(p.finished?'Ver resultado':p.saved?'Continuar':'Abrir simulado')+'</button><button data-token="'+esc(entry[0])+'" onclick="basePrint(this.dataset.token)">Imprimir prova</button>'+(p.finished?'<button data-token="'+esc(entry[0])+'" onclick="basePrint(this.dataset.token,true)">Gabarito</button>':'')+'</div>':top5Active()?'<button class="primary" onclick="top5Full('+slot+')">Gerar simulado completo</button>':'')+'</div>'}).join('')+'</section>';
}
function top5GapPanel(){
 const snap=revisionSnapshot(),units=baseUnits(),hist=new Map(),poolCounts=new Map();
 for(const q of allBase()){let k=questionGroup(q);poolCounts.set(k,(poolCounts.get(k)||0)+1)}
 for(const a of s.quizAttempts||[]){const q=snap.idx.byId.get(a.baseQuestion||revisionBaseId(a,new Map())),k=q?questionGroup(q):a.topic;if(k){let h=hist.get(k)||[];h.push(a);hist.set(k,h)}}
 const rows=units.map(u=>{const k=splitUnitKey(u),h=hist.get(k)||[],recent=h.slice(-10),bad=recent.filter(a=>!a.ok||a.guess).length,covered=splitCovered(u),weight=splitGroup(u.topic)==='esp'?25:15;return {u,k,covered,bad,n:recent.length,priority:weight*((covered?0:1)+(recent.length?bad/recent.length:0)),bank:poolCounts.get(k)||0}});
 const gaps=rows.filter(r=>!r.covered||r.bad).sort((a,b)=>b.priority-a.priority||baseRank(a.u)-baseRank(b.u));
 return '<section class="card studio-panel"><div class="studio-section-head"><h2>Lacunas prioritárias</h2><span class="tag">'+gaps.length+' assuntos</span></div><small>Prioridade por peso, conteúdo ainda não confirmado e erros/chutes nas últimas 10 tentativas por assunto.</small>'+gaps.slice(0,8).map(r=>'<div class="item"><strong class="exam-warn">'+esc(r.u.name)+'</strong><p><small>'+esc(r.u.subject)+' · '+(!r.covered?'Não confirmado · ':'')+(r.n?r.bad+'/'+r.n+' erros/chutes recentes':'Sem tentativas identificadas')+' · '+r.bank+' questões no banco</small></p><div class="line">'+(r.bank?'<button data-list="'+esc(r.u.legSection?'leg'+r.u.legSection.replace(/\./g,''):'topic:'+r.u.topic)+'" onclick="quizSet(this.dataset.list)">Praticar</button>':'')+'<button onclick="go(\'Edital\')">Conferir edital</button></div></div>').join('')+(!gaps.length?'<p>Não há lacunas sinalizadas. Continue praticando.</p>':'')+'</section>';
}
function top5HistoryPanel(){
 const rows=Object.entries(s.baseSimulations||{}).filter(([k,e])=>e.kind==='full').sort((a,b)=>b[0].localeCompare(a[0])).map(([k,e])=>{const list=baseQuizList(k),v=top5Score(list,examAttempts(k,list));return v.valid?'<div class="item line between"><strong>'+fmt(e.date)+' · '+top5Fmt(v.score)+'/10</strong><button data-token="'+esc(k)+'" onclick="baseOpenQuiz(this.dataset.token)">Detalhes</button></div>':''}).filter(Boolean);
 return '<section class="card studio-panel"><h2>Evolução da nota ponderada</h2>'+ (rows.join('')||'<p>Conclua um simulado completo para iniciar a comparação.</p>')+'</section>';
}
function top5HomePanel(){
 if(!top5Active())return '';
 const t=top5DailyTargets(),days=Math.round((new Date(exam+'T12:00:00')-new Date(today()+'T12:00:00'))/86400000),done=sum(t.rows,'done');
 return '<section class="card studio-panel"><div class="studio-section-head"><div><h2>Operação TOP 5</h2><small>'+days+' dias até a prova · 24/01/2027</small></div><span class="tag">'+done+'/'+t.total+' questões</span></div><p>Meta adaptada ao tempo disponível e aos acertos seguros dos últimos sete dias. Específicos têm prioridade diária (62,5% da nota).</p><progress max="'+(t.total||1)+'" value="'+Math.min(t.total,done)+'"></progress>'+t.rows.slice().reverse().map(r=>'<div class="item line between"><div><strong>'+r.label+'</strong><br><small>'+r.done+'/'+r.target+' questões hoje</small></div>'+(r.target>r.done?'<button class="primary" data-g="'+r.g+'" onclick="top5Train(this.dataset.g)">Praticar</button>':'<small>'+(r.target?'Meta atingida':'Sem meta')+'</small>')+'</div>').join('')+'<div class="line"><button onclick="go(\'Simulados\')">Simulados completos</button><button onclick="go(\'Desempenho\')">Lacunas e nota</button></div></section>';
}

function top5ExamOnlinePanel(token){
 const e=s.baseSimulations?.[token];if(!e)return heading('Simulado indisponível','Volte ao histórico.')+'<button onclick="go(\'Simulados\')">Voltar</button>';if(e.kind==='pl'&&e.week===baseWeek()&&!baseBalanced(e))return heading('Prova anterior precisa de ajuste','Abra pelo menu Simulados para concluir a distribuição sem perder o progresso.')+'<button onclick="go(\'Simulados\')">Voltar aos simulados</button>';
 const list=baseQuizList(token);
 if(list.length!==e.ids.length)return heading('Banco de questões incompleto','Restaure o banco original para resolver esta prova sem perder o progresso.')+bankImportPanel()+'<button onclick="go(\'Simulados\')">Voltar aos simulados</button>';
 const latest=examAttempts(token,list);if(latest.size===list.length)return examResults(token,list,latest);
 const d=e.online||{answers:{},current:null},answers=d.answers||{},pending=list.find(x=>!latest.has(x.id)&&!answers[x.originalId]?.choice&&!answers[x.originalId]?.blank),q=list.find(x=>x.n===d.current)||pending||list[0],r=answers[q.originalId]||{},legacy=latest.get(q.id),saved=list.filter(x=>latest.has(x.id)||answers[x.originalId]?.choice||answers[x.originalId]?.blank).length;
 const sections=(e.kind==='full'||e.kind==='retention')?top5Rules.filter(([g])=>e.kind==='full'||list.some(q=>splitGroup(q.topic)===g)).map(([g,label])=>[g,label]):e.kind==='pl'?[['pt','Português'],['leg','Legislação']]:[['esp','Conhecimentos Específicos']];
 const nav=sections.map(([group,label])=>'<div><strong>'+label+'</strong><div class="exam-nav">'+list.filter(x=>splitGroup(x.topic)===group).map(x=>{const a=answers[x.originalId],old=latest.has(x.id),state=old?'Respondida anteriormente':a?.blank?'Em branco':a?.choice?(a.guess?'Marcada como chute':'Respondida'):'Não respondida';return '<button class="'+(x.n===q.n?'exam-current ':'')+(old||a?.choice?'exam-answered ':a?.blank?'exam-blank ':'')+(a?.guess?'exam-guessed':'')+'" data-token="'+esc(token)+'" data-n="'+x.n+'" aria-label="Questão '+x.n+': '+state+'" title="'+state+'" onclick="examNavigate(this.dataset.token,Number(this.dataset.n))">'+String(x.n).padStart(2,'0')+'</button>'}).join('')+'</div></div>').join('');
 const attr=' data-token="'+esc(token)+'" data-n="'+q.n+'"';
 return heading(e.kind==='retention'?'Teste sem consulta':'Simulado online',splitLabel(e.kind)+(e.general?' · Geral':'')+' · '+fmt(e.date))+'<div class="card"><div class="line between"><strong>'+saved+'/'+list.length+' respondidas ou marcadas em branco</strong><button onclick="go(\'Simulados\')">Salvar e sair</button></div><progress value="'+saved+'" max="'+list.length+'"></progress><p><small>As marcações são salvas automaticamente. O gabarito, as explicações e o resultado só aparecem depois de finalizar.</small></p>'+nav+'<small>Marcada: respondida · tracejada: em branco · destaque amarelo: chute.</small></div><div id="quiz-active" class="card" tabindex="-1">'+subjectChip(topic(q.topic)?.subject)+'<small> · Questão '+q.n+' de '+list.length+'</small><h2 class="exam-stem">'+esc(q.stem)+'</h2>'+q.options.map((o,i)=>{const l=String.fromCharCode(65+i),active=(legacy?.choice||r.choice)===l;return '<button class="exam-option '+(active?'exam-selected':'')+'" '+attr+' data-choice="'+l+'" '+(legacy?'disabled':'onclick="examSelect(this.dataset.token,Number(this.dataset.n),this.dataset.choice)"')+' aria-pressed="'+active+'">'+l+' · '+esc(o)+'</button>'}).join('')+(legacy?'<p><small>Resposta registrada no modelo antigo. Ela será preservada.</small></p>':'<label><input type="checkbox" '+attr+' '+(r.guess?'checked':'')+' '+(!r.choice?'disabled':'')+' onchange="examGuess(this.dataset.token,Number(this.dataset.n),this.checked)"> Chutei</label><button '+attr+' onclick="examBlank(this.dataset.token,Number(this.dataset.n))">'+(r.blank?'Em branco (marcada)':'Deixar em branco')+'</button>')+'<div class="line exam-actions"><button data-token="'+esc(token)+'" data-n="'+(q.n-1)+'" '+(q.n===1?'disabled':'')+' onclick="examNavigate(this.dataset.token,Number(this.dataset.n))">Anterior</button><button class="primary" data-token="'+esc(token)+'" data-n="'+(q.n+1)+'" '+(q.n===list.length?'disabled':'')+' onclick="examNavigate(this.dataset.token,Number(this.dataset.n))">Próxima</button><button data-token="'+esc(token)+'" onclick="examFinish(this.dataset.token)">Finalizar simulado</button></div></div>'
}
function top5ExamResults(token,list,latest){
 const weak=list.filter(q=>{const a=latest.get(q.id);return a&&(!a.ok||a.guess)}),correct=list.filter(q=>latest.get(q.id)?.ok).length,safe=list.filter(q=>{const a=latest.get(q.id);return a?.ok&&!a.guess}).length,blank=list.filter(q=>latest.get(q.id)?.blank).length,wrong=list.length-correct-blank,guesses=list.filter(q=>latest.get(q.id)?.guess).length,classified=weak.filter(q=>examReasons[latest.get(q.id)?.errorKind]).length,firstUnclassified=weak.find(q=>!examReasons[latest.get(q.id)?.errorKind]);const e=s.baseSimulations[token];
 const groups=(e.kind==='full'||e.kind==='retention')?top5Rules.filter(([g])=>e.kind==='full'||list.some(q=>splitGroup(q.topic)===g)).map(([g,label])=>[g,label]):e.kind==='pl'?[['pt','Português'],['leg','Legislação']]:[['esp','Conhecimentos Específicos']];
 const stats=groups.map(([key,label])=>{const qs=list.filter(q=>splitGroup(q.topic)===key),a=qs.filter(q=>latest.get(q.id)?.ok).length,b=qs.filter(q=>{const x=latest.get(q.id);return x?.ok&&!x.guess}).length;return '<div class="item"><strong>'+label+' · '+a+'/'+qs.length+' · '+pct(a,qs.length)+'</strong><progress max="'+(qs.length||1)+'" value="'+a+'"></progress><small>'+b+' acertos seguros</small></div>'}).join('');
 const diagnose=Object.entries(examReasons).map(([code,r])=>{const qs=weak.filter(q=>latest.get(q.id)?.errorKind===code);if(!qs.length)return '';const topics=[...new Set(qs.map(q=>groupTitle(questionGroup({...q,id:q.originalId||q.id}))))];return '<div class="item"><strong>'+esc(r.label)+' · '+qs.length+'</strong><p>'+esc(r.action)+'</p><small>'+esc(topics.join(' · '))+'</small></div>'}).join('');
 return (e.kind==='full'?top5ScorePanel(list,latest):'')+heading(e.kind==='retention'?'Correção do teste':'Resultado do simulado',splitLabel(e.kind)+(e.general?' · Geral':'')+' · '+fmt(e.date))+'<div class="card"><div class="metric">'+correct+'/'+list.length+' · '+pct(correct,list.length)+'</div><p>'+safe+' acertos seguros · '+wrong+' erros · '+blank+' em branco · '+guesses+' chutes (certos ou errados)</p>'+stats+'<div class="line"><button onclick="go(\'Simulados\')">Voltar aos simulados</button><button onclick="examFlashcards(\'Todos\')">Questões dos erros e chutes</button></div></div><div class="card"><h2>Diagnóstico e plano de recuperação</h2><p>'+classified+'/'+weak.length+' erros ou chutes classificados. Escolha o motivo em cada questão para direcionar a revisão.</p>'+ (diagnose||'<small>'+(!weak.length?'Nenhum erro ou chute nesta prova.':'Classifique os erros abaixo para montar o plano.')+'</small>')+'</div><div class="card"><h2>Correção das questões</h2>'+list.map(q=>{const a=latest.get(q.id),reason=examReasons[a.errorKind],problem=!a.ok||a.guess,summary=a.blank?'Em branco':a.ok?(a.guess?'Acerto por chute':'Acerto seguro'):'Erro'+(a.guess?' por chute':'');return '<details class="exam-correction" '+(q.id===firstUnclassified?.id?'open':'')+'><summary>Questão '+q.n+' · <strong class="'+(a.ok&&!a.guess?'exam-ok':'exam-warn')+'">'+summary+'</strong> · '+esc(a.choice||'—')+' → '+esc(q.key)+(reason?' · '+esc(reason.label):'')+'</summary><p><strong>'+esc(revisionGroupTitle(revisionGroup({...q,id:q.originalId||q.id})))+'</strong></p><p>'+esc(q.stem)+'</p>'+guideReview(q,a)+(problem?'<label>Motivo do erro / chute<select data-token="'+esc(token)+'" data-n="'+q.n+'" onchange="examClassify(this.dataset.token,Number(this.dataset.n),this.value)"><option value="">Classificar depois</option>'+Object.entries(examReasons).map(([code,r])=>'<option value="'+code+'" '+(a.errorKind===code?'selected':'')+'>'+esc(r.label)+'</option>').join('')+'</select></label>'+(reason?'<p>'+esc(reason.action)+'</p><div class="line">'+examRemedy(q,a.errorKind)+'</div>':''):'')+'</details>'}).join('')+'</div>'
}
function top5Replan(silent=false){
 if(!top5Active())return top5OldReplan(silent);
 refreshBacklog();const start=today(),queue=baseUnits().filter(u=>strategyTopicOK(u.topic)&&!splitCovered(u));const priorities=new Map(strategyRanking().map(r=>[r.id,r.score]));queue.sort((a,b)=>(priorities.get(b.topic)||0)-(priorities.get(a.topic)||0)||baseRank(a)-baseRank(b));
 // Preserve historical plan and any current in-progress block or answer draft.
 const out=s.plan.filter(p=>p.done||p.date<=start),used=new Set(out.filter(p=>p.date===start&&!p.review&&!p.done).map(p=>baseKey(p.topic,p.legSection)));
 for(let i=queue.length-1;i>=0;i--)if(used.has(baseKey(queue[i].topic,queue[i].legSection)))queue.splice(i,1);
 const assigned=new Set(out.filter(p=>p.review&&p.date>=start&&!p.done).map(p=>p.review)),rev=s.reviews.filter(r=>!r.done&&strategyTopicOK(r.topic)).sort((a,b)=>a.due.localeCompare(b.due));
 for(let d=start;d<exam;d=add(d,1)){
  if(s.days[d]?.fixedStudy||s.studyBlocks?.[d]?.some(b=>!b.done))continue;
  const free=Math.max(0,cap(d)-sum(s.sessions.filter(x=>x.date===d),'minutes')-sum(out.filter(p=>p.date===d&&!p.done),'minutes'));
  let reserve=Math.min(free,free>=180?40:free>=60?20:0),rt=reserve;
  for(const rr of rev){if(rr.due<=d&&!assigned.has(rr.id)&&rt>=15){out.push({id:uid(),date:d,topic:rr.topic,minutes:15,review:rr.id});assigned.add(rr.id);rt-=15}}
  if(d>=baseEnd||[3,6].includes(splitDay(d)))continue;
  const pending=out.filter(p=>p.date===d&&!p.review),available=Math.max(0,free-reserve);
  let slots=Math.min(Math.max(0,2-pending.length),available>=100?2:available>=35?1:0);
  let remaining=available;
  for(let j=0;j<slots;j++){
   const hasEsp=pending.some(p=>splitGroup(p.topic)==='esp')||out.some(p=>p.date===d&&!p.review&&splitGroup(p.topic)==='esp');
   const secondary=['pt','leg','leg','pt','leg','rlm','leg'][new Date(d+'T12:00:00').getDay()];
   let i=queue.findIndex(u=>splitGroup(u.topic)===(hasEsp?secondary:'esp'));
   if(i<0)i=queue.findIndex(u=>hasEsp?splitGroup(u.topic)!=='esp':splitGroup(u.topic)==='esp');
   if(i<0)i=0;if(!queue.length)break;
   const u=queue.splice(i,1)[0],minutes=Math.min(120,Math.floor(remaining/(slots-j)));
   if(minutes<35){queue.unshift(u);break}
   out.push({id:'base-'+d+'-'+baseKey(u.topic,u.legSection).replace(/[^a-z0-9-]/gi,'-'),date:d,topic:u.topic,minutes,legSection:u.legSection,baseNew:true});
   remaining-=minutes;
  }
 }
 s.plan=out;s.unplanned=queue.length;update();if(!silent)alert('Ciclo TOP 5 atualizado. '+queue.length+' assuntos ainda sem bloco até a revisão final.');
}
let top5OldReplan;
function top5AddD3(){
 let changed=false;
 for(const tt of s.topics){if(!tt.first||!tt.status)continue;const existing=s.reviews.some(r=>r.topic===tt.id&&r.offset===3&&r.due===add(tt.first,3));if(!existing){s.reviews.push({id:uid(),topic:tt.id,offset:3,due:add(tt.first,3),done:null});changed=true}}
 return changed;
}
function top5Install(){
 top5OldReplan=replan;replan=top5Replan;
 const oldLabel=splitLabel,oldGroupTitle=revisionGroupTitle,oldMark=mark,oldSpacing=spacing,oldBasePanel=baseQuizPanel,oldCoach=coachPanel,oldSchedule=splitSchedulePanel,oldResults=examResults,oldOnline=examOnlinePanel;
 splitLabel=kind=>kind==='full'?'Simulado completo · 50 questões':oldLabel(kind);
 revisionGroupTitle=g=>g.startsWith('top5-')?'TOP 5 · '+(top5Rules.find(r=>'top5-'+r[0]===g)?.[1]||'Prática'):oldGroupTitle(g);
 mark=(id,status)=>{const result=oldMark(id,status);if(top5Active()&&top5AddD3())save();return result};
 spacing=h=>top5Active()?Math.min(7,oldSpacing(h)):oldSpacing(h);
 examResults=(token,list,latest)=>s.baseSimulations?.[token]?.kind==='full'?top5ExamResults(token,list,latest):oldResults(token,list,latest);
 examOnlinePanel=token=>s.baseSimulations?.[token]?.kind==='full'?top5ExamOnlinePanel(token):oldOnline(token);
 baseQuizPanel=(full=false)=>top5Active()?top5SimPanel()+ '<details><summary>Simulados de 30 questões e histórico anterior (opcionais)</summary>'+oldBasePanel(full)+'</details>':oldBasePanel(full);
 coachPanel=()=>top5HistoryPanel()+top5GapPanel()+oldCoach();
 splitSchedulePanel=()=>top5Active()?'<section class="card studio-panel"><h2>Ciclo TOP 5</h2><p>Específicos todos os dias de estudo · quarta e sábado: simulado completo · nos demais dias: novos assuntos e recuperação de lacunas · domingo: prova anterior opcional.</p><p>Revisões D+1, D+3 e D+7, e reforço de erros/chutes. De 18/01 em diante, priorize revisão; 24/01 é a prova oficial.</p></section>':oldSchedule();
 if(top5Active()&&!s.appliedScheduleUpdates?.includes('top5-v1')){
  s.appliedScheduleUpdates??=[];s.appliedScheduleUpdates.push('top5-v1');top5AddD3();replan(true);
 }
}


/* Estratégia FURB: amostra comparável, Anexo IV e histórico local. Nenhum registro antigo é apagado. */
const strategySources=[
 {name:'Câmara de Gaspar · Assistente Administrativo (2024)',n:50,kind:'Mesmo cargo legislativo; edital antigo exigia nível superior',url:'https://www.qconcursos.com/questoes-de-concursos/provas/furb-2024-camara-de-gaspar-sc-assistente-administrativo'},
 {name:'Câmara de Brusque · Agente Administrativo – Recepção (2024)',n:40,kind:'Nível médio; foco específico em atendimento',url:'https://www.qconcursos.com/questoes-de-concursos/provas/furb-2024-camara-de-brusque-sc-agente-administrativo-recepcao'},
 {name:'São João Batista · Assistente Administrativo (2025)',n:40,kind:'Nível médio; Prefeitura',url:'https://www.qconcursos.com/questoes-de-concursos/provas/furb-2025-prefeitura-de-sao-joao-batista-sc-assistente-administrativo'},
 {name:'Jaraguá do Sul · Agente Administrativo (2023)',n:40,kind:'Nível médio; SAMAE',url:'https://www.qconcursos.com/questoes-de-concursos/provas/furb-2023-prefeitura-de-jaragua-do-sul-sc-agente-administrativo'}
];
// Presença dos grupos de assunto nas classificações públicas e nos enunciados consultados; não são contagens de questões nem probabilidades.
const strategyEvidence=[
 {label:'Interpretação de textos',ids:[1],papers:[0,1,2,3]},
 {label:'Morfologia e classes de palavras',ids:[11,12,15],papers:[0,1,2,3]},
 {label:'Pontuação',ids:[8],papers:[0,1,2]},
 {label:'Sintaxe',ids:[18,19],papers:[0,2,3]},
 {label:'Crase',ids:[16],papers:[0,2]},
 {label:'Ortografia',ids:[7],papers:[3]},
 {label:'Aritmética e problemas (eixo RLM)',ids:[23,24,25,26,27,28,35],papers:[3]},
 {label:'Direito administrativo: grupo amplo',ids:[36,37,38,39,40,41,54],papers:[0,2,3]},
 {label:'Atos administrativos',ids:[38],papers:[0,2,3]},
 {label:'Organização e métodos / gestão administrativa',ids:[50,51,58,59,60],papers:[0,1,2,3]},
 {label:'Documentos, arquivo e gestão documental',ids:[44,52,53,63],papers:[0,1,2,3]},
 {label:'Redação oficial e correspondência',ids:[42,43],papers:[0,3]},
 {label:'Ética e postura profissional',ids:[45],papers:[0,1,2,3]},
 {label:'Relações humanas e atendimento',ids:[46,61,62],papers:[0,1,2]},
 {label:'Estoque e patrimônio',ids:[55,56],papers:[0,1]},
 {label:'Orçamento e finanças',ids:[47,48,49],papers:[0,2]},
 {label:'Gestão de pessoas',ids:[57],papers:[3]},
 {label:'Informática aplicada',ids:[64,65,66],papers:[0,1,2]},
 {label:'Segurança da informação e proteção de dados',ids:[67,68],papers:[1,2]},
 {label:'Legislação local/regimento (normas de outros municípios não transferíveis)',ids:[71,72,73,74],papers:[0,1,2,3],local:true}
];
function strategyTopicOK(id){const m=String(id||'').match(/^furb-(\d+)$/);return !!m&&Number(m[1])>=1&&Number(m[1])<=74}
function strategyQuestionOK(q){
 if(!q||!strategyTopicOK(q.topic)||!Array.isArray(q.options)||q.options.length<2||!q.options[String(q.key||'').charCodeAt(0)-65])return false;
 const stem=revisionNormalize(q.stem);
 // Excluir da fila automática somente incompatibilidades identificáveis. Não excluir menções a leis revogadas quando a questão trata da transição/lei atual.
 if(splitGroup(q.topic)==='leg'&&/(?:lei organica|estatuto|regimento interno|lei municipal|lei complementar municipal).{0,100}(?:de|do municipio de|da camara de)\s+(?:gaspar|brusque|jaragua do sul|sao joao batista|florianopolis|itajai|blumenau)\b/.test(stem))return false;
 if(splitGroup(q.topic)==='esp'){
  if(/(?:lei\s*(?:n[.ºo°]*\s*)?8[.]666\s*[/\-]\s*(?:19)?93|lei\s*(?:n[.ºo°]*\s*)?10[.]520\s*[/\-]\s*(?:20)?02)/.test(stem)&&!/14[.]133|transicao|revogad/.test(stem))return false;
  if(/(?:de acordo com|segundo|nos termos|conforme|com base n[ao])[^.]{0,75}(?:8[.]112\s*[/\-]\s*(?:19)?90|9[.]784\s*[/\-]\s*(?:19)?99|1[.]171\s*[/\-]\s*(?:19)?94)\b/.test(stem))return false;
 }
 return true;
}
function strategyEvidenceFor(id){const n=Number(String(id).slice(5)),rows=strategyEvidence.filter(e=>e.ids.includes(n));return {labels:rows.map(e=>e.label),count:new Set(rows.filter(e=>!e.local).flatMap(e=>e.papers)).size,local:rows.some(e=>e.local)}}
function strategyPool(id){return (revisionIndex().byTopic.get(id)||[]).filter(strategyQuestionOK)}
function strategyHistory(){
 const idx=revisionIndex(),lookup=new Map(quizBank.map(q=>[q.id,q])),byTopic=new Map(),byBase=new Map();
 for(const a of s.quizAttempts||[]){const id=revisionBaseId(a,lookup),q=idx.byId.get(id)||lookup.get(a.id);if(q&&!strategyQuestionOK(q))continue;const t=q?.topic||a.topic;if(!strategyTopicOK(t))continue;const event={...a,baseQuestion:id,topic:t};const arr=byTopic.get(t)||[];arr.push(event);byTopic.set(t,arr);const b=byBase.get(id)||[];b.push(event);byBase.set(id,b)}
 return {byTopic,byBase};
}
function strategyRanking(){
 const h=strategyHistory(),d=today(),lastFull=finalFullResults().at(-1),finishedToday=new Set(Object.values(s.strategySessions||{}).filter(x=>x.done&&x.finished===d).map(x=>x.topic));
 return s.topics.filter(t=>strategyTopicOK(t.id)).map(t=>{
   const group=splitGroup(t.id),e=strategyEvidenceFor(t.id),attempts=h.byTopic.get(t.id)||[];
   const latest=new Map();for(const a of attempts)if(!a.study)latest.set(a.baseQuestion,a);
   const sample=[...latest.values()].sort((a,b)=>String(b.date).localeCompare(String(a.date))).slice(0,12),safe=sample.filter(a=>a.ok&&!a.guess).length,bad=sample.length-safe;
   const pool=strategyPool(t.id),fresh=pool.filter(q=>!h.byBase.has(q.id)).length,weight=group==='esp'?25:15;
   const unknown=!sample.length,rate=sample.length?safe/sample.length:null,weak=unknown?.65:1-rate;
   const diagnostic=lastFull?.rows.find(x=>x.g===group),gapBonus=diagnostic?finalGap(finalGoal.targets[group]*weight/100,diagnostic.safe*weight/100)*5:0;
   const last=attempts.at(-1)?.date||'',lastGuided=Object.values(s.strategySessions||{}).filter(x=>x.topic===t.id&&x.done).map(x=>x.finished).sort().at(-1),score=gapBonus+weight*(1+e.count*.18+(e.local?.45:0)+weak*1.4+(unknown?.35:0)+(fresh?.15:0))- (finishedToday.has(t.id)?100:0) -(last===d?10:0)-(lastGuided===add(d,-1)?25:lastGuided===add(d,-2)?12:0);
   return {t,id:t.id,group,e,pool,fresh,score,n:sample.length,safe,bad,rate,unknown,last,finishedToday:finishedToday.has(t.id)};
 }).sort((a,b)=>b.score-a.score||a.id.localeCompare(b.id,undefined,{numeric:true}));
}
function strategyDistinct(pool,history,used=new Set(),limit=5,requireNew=false){
 const stems=new Set(),ids=new Set(),chosen=[];
 const knownStems=new Set();for(const id of history.byBase.keys()){const q=revisionIndex().byId.get(id);if(q)knownStems.add(revisionNormalize(q.stem).replace(/\s+/g,' ').trim())}
 const excludedStems=new Set([...used].map(id=>revisionIndex().byId.get(id)).filter(Boolean).map(q=>revisionNormalize(q.stem).replace(/\s+/g,' ').trim()));
 const rank=q=>{const a=history.byBase.get(q.id)?.at(-1),stem=revisionNormalize(q.stem).replace(/\s+/g,' ').trim();return !a&&!knownStems.has(stem)?0:!a||!a.ok||a.guess?1:2};
 const sorted=pool.filter(q=>!used.has(q.id)&&(!requireNew||rank(q)===0)).sort((a,b)=>rank(a)-rank(b)||(history.byBase.get(a.id)?.at(-1)?.date||'').localeCompare(history.byBase.get(b.id)?.at(-1)?.date||'')||a.id.localeCompare(b.id,undefined,{numeric:true}));
 for(const q of sorted){const stem=revisionNormalize(q.stem).replace(/\s+/g,' ').trim();if(ids.has(q.id)||stems.has(stem)||excludedStems.has(stem))continue;ids.add(q.id);stems.add(stem);chosen.push(q);if(chosen.length>=limit)break}
 return chosen;
}
function strategyActiveSession(){
 return Object.entries(s.strategySessions||{}).reverse().find(([k,x])=>!x.done&&x.stages?.length);
}
function strategyStageName(stage){return {diagnostico:'Diagnóstico',aprendizagem:'Aprendizagem',fixacao:'Fixação inédita'}[stage]||'Estudo guiado'}
function strategyMakeStage(id,phase,limit,requireNew=false){
 const g=s.strategySessions[id],history=strategyHistory(),used=new Set(g.stages.flatMap(st=>s.revisionBatches?.[st.token]?.items?.map(x=>x.id)||[])),pool=strategyPool(g.topic);
 const chosen=strategyDistinct(pool,history,used,limit,requireNew);if(!chosen.length)return false;
 s.revisionBatches??={};let n=1,d=today();while(s.revisionBatches[d+'-'+n])n++;const token=d+'-'+n;
 s.revisionBatches[token]={date:d,group:'strategy-'+g.topic,items:chosen.map(q=>({id:q.id,target:revisionGroup(q)})),guided:{id,phase}};
 g.stages.push({phase,token});save();quizSet('revision:'+token);return true;
}
function strategyNext(group=null,goals=top5DailyTargets(),ranking=strategyRanking()){
 ranking=ranking.filter(r=>r.pool.length&&!r.finishedToday);
 const pending=goals.rows.filter(r=>r.done<r.target),preferred=group||(pending.some(r=>r.g==='esp')?'esp':pending.sort((a,b)=>(b.target-b.done)-(a.target-a.done))[0]?.g);
 const eligible=preferred?ranking.filter(r=>r.group===preferred):ranking;
 return eligible[0]||(!group&&ranking[0]);
}
function strategyStart(group=null){
 if(!top5Active())return;
 const active=strategyActiveSession();if(active){quizSet('revision:'+active[1].stages.at(-1).token);return}
 const selected=strategyNext(group);if(!selected){alert('Banco sem questões disponíveis nessa matéria. Importe seu banco em Cobertura.');return}
 s.strategySessions??={};const id=uid();s.strategySessions[id]={topic:selected.id,date:today(),stages:[],done:false};
 // Em bancos pequenos, reservar questões diferentes para verificação posterior.
 const limit=Math.min(5,Math.max(1,Math.floor(selected.pool.length/2)));
 if(!strategyMakeStage(id,'diagnostico',limit)){delete s.strategySessions[id];save();alert('Nenhuma questão elegível para o diagnóstico.')}
}
function strategyComplete(id,result){
 const g=s.strategySessions[id];if(!g||g.done)return;
 g.done=true;g.result=result;g.finished=today();save();page='Início';render();
}
function strategyAdvance(id){
 const g=s.strategySessions?.[id];if(!g||g.done)return;
 const current=g.stages.at(-1),p=revisionProgress(current.token);if(!p.total||p.done!==p.total)return;
 const rate=p.total>p.study?p.safe/(p.total-p.study):0;
 if(current.phase==='diagnostico'){
  if((rate<.8||p.study)&&strategyMakeStage(id,'aprendizagem',Math.min(8,Math.max(1,Math.floor(strategyPool(g.topic).length/3)))))return;
  if(strategyMakeStage(id,'fixacao',5,true))return;
  strategyComplete(id,'amostra limitada');return;
 }
 if(current.phase==='aprendizagem'){
  if(strategyMakeStage(id,'fixacao',5,true))return;
  strategyComplete(id,'revisar · sem questões inéditas disponíveis');return;
 }
 strategyComplete(id,p.total>=5&&p.safe>=Math.ceil(p.total*.9)?'avanço provisório':p.total<5?'amostra limitada':'reforçar na revisão');
}
function strategyEnd(token,scope,latest){
 const b=s.revisionBatches?.[token],g=b?.guided&&s.strategySessions?.[b.guided.id];if(!g)return null;
 const p=revisionProgress(token),phase=b.guided.phase;
 if(scope.length!==b.items.length)return '<section class="card"><h2>Banco necessário para retomar</h2><p>As respostas continuam salvas. Importe o banco original.</p><button onclick="go(\'Cobertura\')">Conferir banco</button></section>';
 const id=b.guided.id,rate=p.total>p.study?p.safe/(p.total-p.study):0;
 return '<section class="card studio-panel"><h2>'+strategyStageName(phase)+' concluída</h2><div class="metric">'+guideRatio(p)+'</div><small>Acertos seguros e tentativas de estudo</small><p>'+esc(topic(g.topic)?.name||g.topic)+'</p><p>'+(phase==='diagnostico'?(rate>=.8&&!p.study?'Bom diagnóstico. Testaremos com outras questões.':'Vamos aprender pelos erros, sem leitura obrigatória.'):phase==='aprendizagem'?'Agora teste se consegue aplicar o conceito em questões inéditas.':p.total>=5&&rate>=.9?'Avance provisoriamente. A revisão vai confirmar a retenção.':'Amostra pequena ou erros ainda presentes: volte ao assunto na revisão, sem ficar preso nele.')+'</p><div class="line">'+(!g.done&&g.stages.at(-1)?.token===token?'<button class="primary" data-id="'+esc(id)+'" onclick="strategyAdvance(this.dataset.id)">'+(phase==='fixacao'?'Concluir e avançar':'Próxima etapa')+'</button><button data-id="'+esc(id)+'" onclick="strategyComplete(this.dataset.id,\'revisar\')">Avançar e revisar depois</button>':'<button onclick="go(\'Início\')">Voltar ao plano</button>')+'</div></section>';
}
// O prazo vem de uma tentativa ou de um estudo confirmado com data.
// A quantidade de questões inéditas não altera o intervalo.
function reviewLimit(){return [10,15,20].includes(s.reviewSize)?s.reviewSize:10}
function reviewStem(q){return revisionNormalize(q.stem).replace(/\s+/g,' ').trim()||q.id}
function strategyRevisionSnapshot(old){
 const snap=old(),day=today(),rows=[],practiced=new Set(),notebook=[];
 for(const r of snap.rows){
  // O histórico completo fica consultável, mesmo para questões fora da fila automática.
  const all=r.attempts.filter(a=>a.date).sort((a,b)=>a.date.localeCompare(b.date));
  const attempts=all.filter(a=>{
   const q=snap.idx.byId.get(a.baseQuestion);
   return strategyTopicOK(r.topic)&&(!q||strategyQuestionOK(q));
  });
  const progress=notebookProgress(attempts);
  const pool=(progress.problem?snap.idx.byGroup.get(r.key)||[]:r.pool).filter(strategyQuestionOK);
  if(all.some(a=>a.bad)){
   const state=attempts.length===all.length?progress:notebookProgress(all);
   notebook.push({...r,...state,attempts:all,eligible:!!(progress.needs&&pool.length)});
  }
  if(!attempts.length)continue;
  practiced.add(r.topic);
  rows.push({...r,...progress,attempts,pool});
 }
 // Uma marcação manual no edital vale para o tema, não para todos os seus subtópicos.
 for(const t of s.topics){
  if(!strategyTopicOK(t.id)||!t.status||!t.first||practiced.has(t.id))continue;
  const schedule=(s.reviews||[]).filter(r=>r.topic===t.id&&r.due);
  const due=schedule.filter(r=>!r.done).map(r=>r.due).sort()[0]||(!schedule.length?add(t.first,1):null);
  if(!due)continue;
  const pool=strategyPool(t.id).filter(q=>{
   const code=revisionGroup(q).split(':')[1];
   return !legSections[t.id]||!code||baseCovered({topic:t.id,legSection:code.split('').join('.')});
  });
  rows.push({key:t.id,topic:t.id,title:t.name,subject:t.subject,studied:true,pool,attempts:[],
   last:t.first,reviewDue:due,needs:false,miss:0,safeAfter:0});
 }
 for(const r of rows){
  r.poolSize=r.pool.length;
  r.fresh=r.pool.filter(q=>!snap.history.has(q.id)).length;
  r.due=r.reviewDue<=day;
  r.overdue=r.reviewDue<day;
 }
 return {...snap,notebook,rows:rows.sort((a,b)=>Number(b.overdue)-Number(a.overdue)||Number(b.due)-Number(a.due)||
  Number(b.needs)-Number(a.needs)||a.reviewDue.localeCompare(b.reviewDue)||b.miss-a.miss)};
}
function reviewContext(snap){
 const known=new Set(),answeredToday=new Set(),reserved=new Set(),day=today();
 for(const [id,attempts] of snap.history){
  const q=snap.idx.byId.get(id);if(!q)continue;
  const stem=reviewStem(q);known.add(stem);
  if(attempts.some(a=>a.date===day))answeredToday.add(stem);
 }
 // Não revelar perguntas de um simulado ou de uma lista ainda em curso.
 const reserve=id=>{const q=snap.idx.byId.get(id);if(q)reserved.add(reviewStem(q))};
 const done=new Set((s.quizAttempts||[]).map(a=>a.id));
 for(const [token,x] of Object.entries(s.baseSimulations||{})){
  for(const id of x.ids||[])if(!done.has('personal-'+token+'-'+id))reserve(id);
 }
 for(const [token,b] of Object.entries(revisionBatches())){
  if(b.group==='day'&&b.date!==day)continue;
  for(const item of b.items)if(!done.has(revisionCopyId(token,item.id)))reserve(item.id);
 }
 return {known,answeredToday,reserved};
}
function reviewAvailable(snap,ctx){
 const groups=new Map(),seen=new Set();
 for(const [key,qs] of snap.idx.byGroup){
  for(const q of qs){
   if(!strategyQuestionOK(q))continue;
   const stem=reviewStem(q);
   if(ctx.known.has(stem)||ctx.reserved.has(stem)||seen.has(stem))continue;
   seen.add(stem);
   if(!groups.has(key))groups.set(key,{key,topic:q.topic,subject:topic(q.topic)?.subject,title:revisionGroupTitle(key),pool:[]});
   groups.get(key).pool.push(q);
  }
 }
 return [...groups.values()].sort((a,b)=>a.title.localeCompare(b.title,'pt-BR'));
}
function strategyRevisionSelection(key,snap=revisionSnapshot()){
 const drill=key==='notebook',daily=key==='day',mixed=daily||drill||key==='all',limit=daily||drill?reviewLimit():mixed?10:5;
 const ctx=reviewContext(snap),day=today();
 if(key.startsWith('fresh:')){
  const row=reviewAvailable(snap,ctx).find(r=>r.key===key.slice(6));
  return row?row.pool.slice(0,limit).map(q=>({id:q.id,target:row.key})):[];
 }
 let rows;
 if(mixed){
  const rank=new Map(strategyRanking().map(r=>[r.id,r.score]));
  const priority=r=>r.needs?(r.due?0:1):r.overdue?2:3;
  rows=snap.rows.filter(r=>r.poolSize&&(daily?r.due||r.problem?.date===day:r.needs))
   .sort((a,b)=>priority(a)-priority(b)||Number(b.status==='critical')-Number(a.status==='critical')||
    a.reviewDue.localeCompare(b.reviewDue)||(rank.get(b.topic)||0)-(rank.get(a.topic)||0));
 }else{
  rows=[snap.rows.find(r=>r.key===key)||{key,pool:revisionPool(key,snap.idx).filter(strategyQuestionOK)}];
 }
 const lists=rows.map(r=>{
  const qs=[];
  for(const q of r.pool){
   const stem=reviewStem(q);
   if(ctx.reserved.has(stem)||(mixed&&!drill&&ctx.answeredToday.has(stem)))continue;
   const a=snap.history.get(q.id)?.at(-1);
   qs.push({id:q.id,stem,date:a?.date||'',rank:!ctx.known.has(stem)?0:ctx.answeredToday.has(stem)?4:q.id===r.attempts?.at(-1)?.baseQuestion?3:a&&(!a.ok||a.guess)?1:2});
  }
  qs.sort((a,b)=>a.rank-b.rank||a.date.localeCompare(b.date));
  return {key:r.key,qs,index:0};
 });
 // Uma por conceito em cada rodada, sem repetir enunciados.
 const chosen=[],seen=new Set();
 while(chosen.length<limit){
  const before=chosen.length;
  for(const list of lists){
   while(list.index<list.qs.length){
    const q=list.qs[list.index++];
    if(seen.has(q.stem))continue;
    seen.add(q.stem);chosen.push({id:q.id,target:list.key});break;
   }
   if(chosen.length===limit)break;
  }
  if(chosen.length===before)break;
 }
 return chosen;
}

let reviewTab='';
function reviewSetSize(size){
 if(revisionExisting('day')||![10,15,20].includes(Number(size)))return;
 s.reviewSize=Number(size);update();
}
function reviewDailyCard(daily,home=false){
 const {done,total,token,safe}=daily,complete=total>0&&done===total;
 const title=complete?'Revisão de hoje concluída':total?'Revisão de hoje':'Revisão em dia';
 const subtitle=complete?`${daily.study?guideRatio(daily)+' · acertos seguros e estudo':safe+' de '+total+' acertos sem chute'}. O restante é opcional por hoje.`
  :token?'Continue de onde parou. Seu bloco já está salvo.'
  :total?'Erros e chutes com revisão pendente têm prioridade.':'Nenhuma questão pendente no bloco de hoje.';
 const size=!token&&total&&!retaActive()?`<label class="rv-size">Até <select aria-label="Limite de questões por dia" onchange="reviewSetSize(this.value)">${[10,15,20].map(n=>`<option ${n===reviewLimit()?'selected':''}>${n}</option>`).join('')}</select> questões</label>`:'';
 return `<section class="card rv-daily ${complete||!total?'rv-done':''} ${home?'studio-panel':''}">
  <div class="rv-between"><h2>${title}</h2>${size}</div>
  <p>${subtitle}</p>
  ${total?`<div class="rv-meter"><progress aria-label="Progresso da revisão diária" value="${done}" max="${total}"></progress><strong>${done}/${total}</strong></div>`:''}
  <div class="rv-actions">
   ${total&&!complete?revisionButton('day',token?'Continuar revisão':'Começar revisão') : ''}
   ${home?`<button onclick="go('Flashcards')">Ver revisões</button>`:!token&&total?'<small>O limite fica salvo. A lista pode ser menor se faltarem questões diferentes.</small>':''}
  </div>
 </section>`;
}
function reviewResume(){
 const open=[];
 for(const [token,b] of Object.entries(revisionBatches()).reverse()){
  if(b.guided||b.group.startsWith('top5-')||b.group==='day'&&b.date===today())continue;
  const p=revisionProgress(token);if(p.done>=p.total)continue;
  open.push(`<div class="rv-item"><div><strong>${esc(revisionListTitle(token))}</strong><small>${fmt(b.date)}</small></div><button data-token="${esc(token)}" onclick="quizSet('revision:'+this.dataset.token)">Continuar · ${p.done}/${p.total}</button></div>`);
 }
 return open.length?`<details class="card rv-resume"><summary>Retomar outras listas (${open.length}) · opcional</summary>${open.join('')}</details>`:'';
}
function reviewTopicLine(r,kind,ctx){
 const available=kind==='fresh',key=available?'fresh:'+r.key:r.key;
 const token=revisionExisting(key),p=token&&revisionProgress(token);
 const problem=r.problem?(r.problem.study?guideLabel(r.problem):r.problem.guess?'Chute':r.problem.blank?'Em branco':'Erro')+' em '+fmt(r.problem.date):'';
 const age=r.reviewDue?ageDays(r.reviewDue):0;
 const note=available?`${r.pool.length} ${r.pool.length===1?'questão inédita':'questões inéditas'}`
  :kind==='late'?`${age} dia${age===1?'':'s'} de atraso${problem?' · '+problem:''}`
  :(problem?problem+' · ':'')+(r.reviewDue===today()?'Revisão hoje':'Revisão em '+fmt(r.reviewDue));
 const count=Math.min(5,new Set(r.pool.map(reviewStem).filter(stem=>!ctx.reserved.has(stem))).size);
 const label=p?`Continuar · ${p.done}/${p.total}`:`${available?'Praticar':'Revisar'} · ${count} ${count===1?'questão':'questões'}`;
 return `<article class="rv-item"><div><small>${esc(r.subject)}</small><strong>${esc(r.title)}</strong><span>${esc(note)}</span></div>
  ${p||count?revisionButton(key,label,'rv-practice'):r.poolSize?'<small>Questões em outra lista</small>':`<button onclick="go('Cobertura')">Conferir banco</button>`}</article>`;
}
function strategyReviewPanel(){
 const snap=revisionSnapshot(),daily=revisionDailyStatus(snap),ctx=reviewContext(snap);
 const available=reviewAvailable(snap,ctx);
 const subjects=[...new Set([...snap.rows,...available].map(r=>r.subject).filter(Boolean))].sort();
 if(!subjects.includes(revisionFilter))revisionFilter='Todos';
 const within=r=>revisionFilter==='Todos'||r.subject===revisionFilter;
 const rows=snap.rows.filter(within);
 const tabs=[
  {key:'late',label:'Atrasadas',items:rows.filter(r=>r.overdue),info:'Assuntos estudados com revisão vencida antes de hoje.',empty:'Nenhuma revisão atrasada.'},
  {key:'weak',label:'Reforço',items:rows.filter(r=>!r.overdue&&r.needs),info:'Erros e chutes em recuperação. Os que já venceram ficam em Atrasadas.',empty:'Nenhum erro ou chute em recuperação.'},
  {key:'fresh',label:'Disponíveis',items:available.filter(within),info:'Questões inéditas para praticar quando quiser. Não contam como atraso.',empty:'Nenhuma questão inédita livre neste filtro.'}
 ];
 const selected=tabs.find(t=>t.key===reviewTab)||tabs.find(t=>t.items.length)||tabs[0];
 const lines=items=>items.map(r=>reviewTopicLine(r,selected.key,ctx)).join('');
 const contents=selected.key==='fresh'&&revisionFilter==='Todos'?subjects.map(subject=>{
  const group=selected.items.filter(r=>r.subject===subject);
  if(!group.length)return '';
  const count=group.reduce((n,r)=>n+r.pool.length,0);
  return `<details class="rv-subject"><summary>${esc(subject)} <small>· ${count} ${count===1?'inédita':'inéditas'}</small></summary>${lines(group)}</details>`;
 }).join(''):lines(selected.items);
 const schedule=rows.filter(r=>!r.needs&&!r.overdue).sort((a,b)=>a.reviewDue.localeCompare(b.reviewDue));
 const due=schedule.filter(r=>r.due).length;
 return `<div class="rv-page">
  <div class="studio-heading-date">${fmt(today())}</div><h1>Revisão</h1>
  ${reviewDailyCard(daily)}
  ${notebookLink()}
  ${reviewResume()}
  <div class="rv-between rv-filter"><h2>Por assunto</h2>
   <label>Matéria <select onchange="revisionFilter=this.value;reviewTab='';render()">${['Todos',...subjects].map(x=>`<option value="${esc(x)}" ${revisionFilter===x?'selected':''}>${esc(x)}</option>`).join('')}</select></label>
  </div>
  <div class="rv-tabs" role="group" aria-label="Assuntos por categoria">${tabs.map(t=>`<button type="button" data-kind="${t.key}" aria-pressed="${t===selected}" onclick="reviewTab=this.dataset.kind;render()"><span>${t.label}</span><b>${t.items.length}</b></button>`).join('')}</div>
  <section class="card rv-list" data-kind="${selected.key}" aria-label="${selected.label}">
   <p>${selected.info}</p>
   ${contents||`<div class="rv-empty">${selected.empty}</div>`}
  </section>
  ${schedule.length?`<details class="card rv-list" data-kind="next"><summary>Revisões agendadas · ${due} para hoje e ${schedule.length-due} futuras</summary>
   <p>Erros e chutes têm revisões em 1, 3 e 7 dias. Após o domínio, há uma revisão de manutenção no 15º dia.</p>
   ${schedule.map(r=>reviewTopicLine(r,'next',ctx)).join('')}</details>`:''}
  ${revisionPrintPanel()}${strategyLegacyCards()}
 </div>`;
}


function strategySourcesPanel(){
 return '<details class="card studio-panel"><summary><strong>Como as prioridades foram definidas</strong></summary><p>Amostra: 4 provas FURB (170 questões no total dos cadernos). Foi comparada a presença dos grupos temáticos nas classificações e nos enunciados consultados; não é uma auditoria individual de todas as 170 questões nem uma previsão da próxima prova.</p><p>O <a href="https://anexos-r2.selecao.net.br/uploads/342/concursos/581/anexos/d1056397-c44a-4e41-9330-d52cab0024bb.pdf" target="_blank" rel="noopener">Anexo IV do edital</a> é o filtro principal. Os tópicos previstos não são descartados por ausência na amostra. Normas locais de outros municípios não são conteúdo da sua prova.</p>'+strategySources.map(x=>'<div class="item"><a href="'+x.url+'" target="_blank" rel="noopener">'+esc(x.name)+'</a><br><small>'+x.n+' questões · '+esc(x.kind)+'</small></div>').join('')+'<h3>Presença na amostra, por grupo</h3>'+strategyEvidence.map(e=>'<div class="item line between"><span>'+esc(e.label)+'</span><span class="tag">'+e.papers.length+'/4'+(e.local?' · local':'')+'</span></div>').join('')+'<small>As provas não são idênticas: categorias amplas podem incluir subtópicos diferentes e legislação de outro órgão não gera frequência para cada lei de São Francisco do Sul.</small></details>';
}
function strategyRankingPanel(){
 const rows=strategyRanking(),available=rows.filter(r=>r.pool.length),missing=rows.filter(r=>!r.pool.length);
 return '<section class="card studio-panel"><div class="studio-section-head"><h2>Radar de prioridades</h2><span class="tag">'+available.length+'/'+rows.length+' temas com questões</span></div><small>Prioridade = relevância observada, peso do edital, pontos seguros a recuperar no último simulado, erros/chutes, conteúdo não testado e rotação. Não é chance de cair na prova.</small>'+available.slice(0,8).map((r,i)=>'<div class="item"><div class="line between"><strong>'+esc(r.t.name)+'</strong><span class="tag">'+(i<3?'Alta':'Próxima')+'</span></div><small>'+esc(r.t.subject)+' · '+(r.e.local?'Norma local do edital':r.e.count?'Grupo visto em '+r.e.count+'/4 provas':'Previsto no edital; sem evidência específica na amostra')+' · '+(r.n?r.safe+'/'+r.n+' seguros recentes':'Ainda não testado')+' · '+r.fresh+' inéditas no banco</small><div class="line"><button data-id="'+esc(r.id)+'" onclick="dominioOpen(this.dataset.id)">O que preciso saber?</button></div></div>').join('')+(missing.length?'<details><summary>'+missing.length+' tópicos do edital sem questões no banco deste aparelho</summary><p>Importe o banco privado para ampliar a cobertura; não serão marcados como aprendidos automaticamente.</p>'+missing.map(r=>'<div class="item">'+esc(r.t.name)+'</div>').join('')+'</details>':'')+'</section>';
}
function strategyProgressPanel(){
 const entries=Object.entries(s.baseSimulations||{}).filter(([k,e])=>e.kind==='full').sort((a,b)=>a[0].localeCompare(b[0])).map(([k])=>{const list=baseQuizList(k);return top5Score(list,examAttempts(k,list))}).filter(v=>v.valid),a=entries.at(-2),b=entries.at(-1),h=strategyHistory();
 const groups=top5Rules.map(([g,label,n,w])=>{const rows=[...h.byTopic].filter(([tid])=>splitGroup(tid)===g).flatMap(([tid,ar])=>ar),last=new Map();for(const x of rows)if(!x.study)last.set(x.baseQuestion,x);const unique=[...last.values()],safe=unique.filter(x=>x.ok&&!x.guess).length;return {g,label,n,w,total:unique.length,safe}});
 return guideReport()+'<section class="card studio-panel"><h2>Evolução em pontos · meta 9,30+</h2>'+(b?'<div class="metric">'+top5Fmt(b.score)+'/10</div><p>'+(a?'Variação entre os dois últimos simulados completos: '+(b.score-a.score>=0?'+':'')+top5Fmt(b.score-a.score):'Primeiro simulado completo: referência inicial')+'</p>':'<p>Finalize dois simulados completos para medir pontos recuperados. O estudo abaixo é separado da nota oficial.</p>')+groups.map(r=>{const final=b?.rows.find(x=>x.g===r.g),prev=a?.rows.find(x=>x.g===r.g),delta=final&&prev?final.points-prev.points:null;return '<div class="item"><strong>'+r.label+'</strong><p><small>'+r.safe+'/'+r.total+' questões distintas com último acerto seguro'+(final?' · '+top5Fmt(final.points)+'/'+top5Fmt(r.n*r.w/100)+' no último simulado':'')+(delta!==null?' · '+(delta>=0?'+':'')+top5Fmt(delta)+' ponto(s) vs. anterior':'')+'</small></p><progress value="'+r.safe+'" max="'+(r.total||1)+'"></progress></div>'}).join('')+'<small>Acerto seguro não é previsão de nota; a comparação em pontos usa apenas provas completas, com as mesmas proporções.</small></section>';
}
function strategyHome(){
 const d=today(),goals=top5DailyTargets(),dly=revisionDailyStatus(),active=strategyActiveSession(),rank=strategyRanking(),next=strategyNext(null,goals,rank),left=Math.round((new Date(exam+'T12:00:00')-new Date(d+'T12:00:00'))/86400000),slot=splitDay(d)===3?1:splitDay(d)===6?2:0,sim=slot&&top5SimEntries().find(([k,e])=>e.slot===slot),simPending=cap(d)>=120&&slot&&(!sim||!examProgress(sim[0]).finished),dailyDone=sum(goals.rows,'done');
 const title=active?'Continuar estudo guiado':simPending?'Simulado completo de hoje':goals.total&&goals.rows.every(r=>r.done>=r.target)&&dly.done>=dly.total?'Meta de hoje alcançada':'Estudar agora';
 const subtitle=active?(topic(active[1].topic)?.name||'Assunto do bloco')+' · '+strategyStageName(active[1].stages.at(-1).phase):simPending?'50 questões · objetivo 9,30–9,50':next?'Próximo tema prioritário: '+next.t.name:'Importe o banco para ampliar seus temas.';
 const heroAction=active?'strategyStart()':simPending?"go('Simulados')":'dominioOpen()';
 return '<div class="studio-home"><div class="studio-page-head"><div><div class="studio-heading-date">'+esc(fmt(d))+' · '+left+' dias até a prova</div><h1>Hoje</h1><p>Operação TOP 5 · meta 9,30+</p></div><label class="studio-time-control">Tempo disponível<select onchange="setDailyTime(this.value)">'+[...new Set([0,30,60,120,180,210,240,360,cap(d)])].sort((a,b)=>a-b).map(v=>'<option value="'+v+'" '+(v===cap(d)?'selected':'')+'>'+studioMinutes(v)+'</option>').join('')+'</select></label></div>'+dominioHomeEntry(next)+finalGoalPanel()+'<section class="studio-hero"><div class="studio-hero-content"><h2>'+esc(title)+'</h2><p>'+esc(subtitle)+'</p><div class="studio-hero-actions"><button class="primary" onclick="'+heroAction+'">'+(active?'Continuar':simPending?'Abrir simulado':'Estudar agora')+'</button>'+(simPending&&!active?'<button onclick="dominioOpen()">Estudar por roteiro</button>':'')+(dly.total>dly.done?revisionButton('day','Revisão de hoje'):'')+(!active&&studioLastQuiz()&&!studioIsExpired(studioLastQuiz())?'<button onclick="studioResumeQuiz()">Retomar lista anterior</button>':'')+'</div></div><div class="studio-ring-wrap"><div class="studio-ring" style="--completion:'+(goals.total?Math.min(100,Math.round(100*goals.rows.reduce((n,r)=>n+Math.min(r.done,r.target),0)/goals.total)):0)+'%"><div><strong>'+goals.rows.reduce((n,r)=>n+Math.min(r.done,r.target),0)+'/'+goals.total+'</strong><small>questões</small></div></div><div><strong>Meta adaptativa</strong><small>Sem acumular atrasos</small></div></div></section>'+(!cap(d)?'<div class="card"><p>Dia sem meta obrigatória. Descanse ou retome quando tiver disposição.</p></div>':'')+'<div class="studio-two"><section class="card studio-panel"><h2>Meta de hoje</h2><p><small>Treino distribuído aproximadamente 60% Específicos · 25% Legislação · 10% Português · 5% RLM; prova completa mantém os pesos reais. Cada questão distinta conta uma vez no dia.</small></p>'+goals.rows.slice().reverse().map(r=>'<div class="item line between"><div><strong>'+r.label+'</strong><br><small>'+r.done+'/'+r.target+' questões</small></div>'+(r.done<r.target?'<button data-g="'+r.g+'" onclick="dominioOpenGroup(this.dataset.g)">Abrir roteiro</button>':'<span class="tag">'+(r.target?'Meta atingida':'Opcional')+'</span>')+'</div>').join('')+'</section>'+reviewDailyCard(dly,true)+'</div>'+retentionPanel()+retentionSundayPanel()+strategyRankingPanel()+strategyProgressPanel()+'<section class="card studio-panel"><h2>Provas e simulados</h2><p>Quarta e sábado · 50 questões · 4h · mesmo peso do edital.</p><button onclick="go(\'Simulados\')">Abrir simulados</button></section>'+strategySourcesPanel()+(!privateBankCount?'<section class="studio-bank-notice"><div><strong>Banco privado não carregado neste dispositivo</strong><small>Importe o JSON original; o progresso existente não será apagado.</small></div><button onclick="go(\'Cobertura\')">Conferir banco</button></section>':'')+'</div>';
}
function strategyLegacyCards(){
 return '<details class="card"><summary>Flashcards anteriores · opcionais ('+(s.cards||[]).length+')</summary><p>Preservados, fora da fila diária. A revisão principal agora é por questões.</p>'+ (s.cards||[]).map(c=>'<details class="item"><summary>'+esc(c.front)+'</summary><p>'+esc(c.back)+'</p></details>').join('')+'</details>';
}


function strategyInstall(){
 const oldSnap=revisionSnapshot,oldRevEnd=revisionEnd,oldGroup=revisionGroupTitle,oldScope=revisionScope,oldAvailable=top5Available,oldSplitSource=splitExamSource,oldSplitPool=splitPool,oldBlocks=quizDailyBlocks,oldTaskRows=taskRows,oldHint=hintPanel,oldCheat=cheatForQuiz,oldTime=setDailyTime,oldCoach=coachPanel,oldSchedule=splitSchedulePanel,oldReplan=replan,oldTrain=top5Train;
 revisionGroupTitle=g=>g==='guide-check'?'Verificação imediata':g==='notebook'?'Refazer meus erros':g?.startsWith('fresh:')?'Prática · '+oldGroup(g.slice(6)):typeof g==='string'&&g.startsWith('strategy-')?'Estudo guiado · '+(topic(g.slice(9))?.name||'Assunto'):oldGroup(g);
 revisionSnapshot=()=>strategyRevisionSnapshot(oldSnap);
 revisionSelection=strategyRevisionSelection;
 revisionUrgency=r=>r.overdue;
 revisionEnd=(token,scope,latest)=>strategyEnd(token,scope,latest)||oldRevEnd(token,scope,latest)+notebookLink();
 revisionScope=token=>{const list=oldScope(token),b=s.revisionBatches?.[token];return b?.guided?list.map(q=>({...q,source:strategyStageName(b.guided.phase)+' · '+q.source.replace(/^Revisão · /,'')})):list};
 revisionPanel=strategyReviewPanel;
 top5Available=()=>oldAvailable().filter(strategyQuestionOK);
 splitPool=kind=>oldSplitPool(kind).filter(strategyQuestionOK);
 splitExamSource=(...args)=>{const x=oldSplitSource(...args);return {...x,pool:x.pool.filter(strategyQuestionOK)}};
 quizDailyBlocks=(d=today())=>oldBlocks(d).filter(b=>!top5Active(d)||strategyTopicOK(b.topic)).map(b=>{if(!top5Active(d))return b;const existing=studioDraftFor('bloco:'+b.id);if(existing?.current)return b;const ids=new Map(quizBank.map(q=>[q.id,q]));return {...b,questionIds:b.questionIds.filter(id=>strategyQuestionOK(ids.get(id)))}}).filter(b=>b.questionIds.length);
 taskRows=()=>oldTaskRows().filter(r=>!top5Active()||!r.topic||strategyTopicOK(r.topic))
  .map(r=>r.id==='revision'?{...r,detail:r.detail.split(' · ')[0]}:r);
 const isVerification=()=>{const phase=quizTopic?.startsWith('revision:')&&s.revisionBatches?.[quizTopic.slice(9)]?.guided?.phase;return phase==='diagnostico'||phase==='fixacao'};
 hintPanel=(...args)=>isVerification()?'':oldHint(...args);
 cheatForQuiz=(...args)=>isVerification()?'':oldCheat(...args);
 setDailyTime=v=>{if([0,30].includes(Number(v))){s.days[today()]={...s.days[today()],limit:Number(v)};replan(true)}else oldTime(v)};
 top5Train=g=>top5Active()?strategyStart(g):oldTrain(g);
 coachPanel=()=>finalGoalPanel()+strategyProgressPanel()+strategyRankingPanel()+strategySourcesPanel()+oldCoach();
 splitSchedulePanel=()=>top5Active()?'<section class="card studio-panel"><h2>Preparação estratégica</h2><p>Meta 9,30–9,50: 60% do tempo em Específicos, 25% Legislação, 10% Português, 5% RLM. Após a leitura breve do caderno, recupere de memória e resolva questões. Revisões D+1, D+3 e D+7. Quarta e sábado: simulado completo. Sem acumular metas perdidas; ajuste o tempo disponível.</p></section>':oldSchedule();
 replan=(silent=false)=>oldReplan(silent);
 if(top5Active()&&!s.appliedScheduleUpdates?.includes('strategy-furb-v1')){
  s.appliedScheduleUpdates??=[];s.appliedScheduleUpdates.push('strategy-furb-v1');
  // Preserve the old planning snapshot; answer history, cards, private IndexedDB and sync keys are untouched.
  s.strategyPreviousPlan??=structuredClone(s.plan||[]);save();
 }
}


/* Testes independentes e provas reais de domingo — somente novos registros, sem migração destrutiva. */
const retentionOffsets=[1,3,7];
const retentionPapers=[
 {date:'2026-12-20',name:'Câmara de Gaspar · Assistente Administrativo (2024)',n:50,note:'Mesmo cargo legislativo; nível superior na edição anterior.',paper:'https://arquivos.qconcursos.com/prova/arquivo_prova/108229/furb-2024-camara-de-gaspar-sc-assistente-administrativo-prova.pdf',key:'https://concursos.furb.br/concurso/338-camara-municipal-de-gaspar-concurso-publico-edital-no'},
 {date:'2026-12-27',name:'Câmara de Brusque · Agente Administrativo – Recepção (2024)',n:40,note:'Nível médio; ambiente legislativo e atendimento.',paper:'https://www.qconcursos.com/questoes-de-concursos/provas/furb-2024-camara-de-brusque-sc-agente-administrativo-recepcao',key:'https://concursos.furb.br/concurso/373-camara-municipal-de-brusque-concurso-publico-edital-no'},
 {date:'2027-01-03',name:'Prefeitura de São João Batista · Assistente Administrativo (2025)',n:40,note:'Mesmo cargo de nível médio; administração municipal.',paper:'https://www.qconcursos.com/questoes-de-concursos/provas/furb-2025-prefeitura-de-sao-joao-batista-sc-assistente-administrativo',key:'https://concursos.furb.br/informacoes/468'},
 {date:'2027-01-10',name:'SAMAE de Jaraguá do Sul · Agente Administrativo (2023)',n:40,note:'Nível médio; administração e rotinas de trabalho.',paper:'https://gabarite.com.br/provas-de-concursos/1104-agente-administrativo-prefeitura-de-jaragua-do-sul-sc-furb-2023',key:'https://concursos.furb.br/informacoes/259/'},
 {date:'2027-01-17',name:'Prefeitura de Blumenau · Agente Administrativo (2025)',n:40,note:'Processo seletivo de nível médio; Português e administração.',paper:'https://www.qconcursos.com/questoes-de-concursos/provas/furb-2025-prefeitura-de-blumenau-sc-agente-administrativo',key:'https://concursos.furb.br/informacoes/489'}
];
function retentionEntries(){return Object.entries(s.baseSimulations||{}).filter(([,e])=>e.kind==='retention')}
function retentionStats(attempts){attempts=attempts.filter(a=>!a.study);const total=attempts.length,correct=attempts.filter(a=>a.ok).length,safe=attempts.filter(a=>a.ok&&!a.guess&&!a.blank).length;return {total,correct,safe}}
function retentionResult(token){
 const e=s.baseSimulations?.[token];if(e?.kind!=='retention')return null;
 const ids=new Set(e.ids.map(id=>'personal-'+token+'-'+id)),latest=new Map((s.quizAttempts||[]).filter(a=>ids.has(a.id)).map(a=>[a.id,a]));
 return { ...retentionStats([...latest.values()]),finished:latest.size===e.ids.length&&e.ids.length>0,date:[...latest.values()].map(a=>a.date).sort().at(-1)||e.date };
}
function retentionStudy(d=today()){
 const idx=revisionIndex(),lookup=new Map(quizBank.map(q=>[q.id,q])),guided=new Set(Object.entries(s.revisionBatches||{}).filter(([,b])=>b.guided||String(b.group).startsWith('top5-')).flatMap(([k,b])=>(b.items||[]).map(x=>'rev-session-'+k+'-'+x.id)));
 const first=new Map();
 for(const a of s.quizAttempts||[]){
  if(a.date!==d||String(a.id).startsWith('personal-')||(String(a.id).startsWith('rev-session-')&&!guided.has(a.id)))continue;
  const id=revisionBaseId(a,lookup),q=idx.byId.get(id)||lookup.get(a.id);
  if(!strategyQuestionOK(q))continue;
  // Primeira tentativa do dia, sem inflar a base comparativa por repetição.
  if(!first.has(id))first.set(id,{...a,baseQuestion:id,topic:q.topic,concept:revisionGroup(q)});
 }
 return [...first.values()];
}
function retentionPlan(parent=null){
 const hist=strategyHistory(),study=parent?[]:retentionStudy(),e=parent?s.baseSimulations?.[parent]:null;
 const topics=parent?(e?.retention?.topics||[]):[...new Set(study.map(a=>a.topic))];
 const concepts=new Set(parent?(e?.retention?.concepts||[]):study.map(a=>a.concept));
 const excluded=new Set();
 // Excluir também questões vistas em listas de prova/revisão, mesmo que a resposta ainda não tenha sido entregue.
 for(const x of Object.values(s.baseSimulations||{}))for(const id of x.ids||[])excluded.add(id);
 for(const b of Object.values(s.revisionBatches||{}))for(const x of b.items||[])excluded.add(x.id);
 for(const c of s.cards||[])if(c.quizId)excluded.add(c.quizId);
 const lookup=new Map(quizBank.map(q=>[q.id,q]));for(const a of Object.values(s.quizDrafts||{}))if(a?.current)excluded.add(lookup.get(a.current)?.originalId||a.current);
 const pool=topics.flatMap(t=>strategyPool(t));
 const fresh=strategyDistinct(pool,hist,excluded,pool.length,true);
 const weight=t=>parent?(e.retention.distribution?.[t]||1):study.filter(a=>a.topic===t).length;
 const selected=[],counts={};
 while(selected.length<10&&fresh.length){
  // Priorizar o conceito praticado; equilibrar cobertura por assunto e volume efetivamente estudado.
  fresh.sort((a,b)=>Number(concepts.has(revisionGroup(b)))-Number(concepts.has(revisionGroup(a)))||((counts[a.topic]||0)/weight(a.topic)-(counts[b.topic]||0)/weight(b.topic))||Number(splitGroup(b.topic)==='esp')-Number(splitGroup(a.topic)==='esp'));
  const q=fresh.shift();selected.push(q);counts[q.topic]=(counts[q.topic]||0)+1;
 }
 const tested=[...new Set(selected.map(q=>q.topic))],testedConcepts=[...new Set(selected.map(q=>revisionGroup(q)))];
 return {selected,topics:tested,concepts:testedConcepts,distribution:counts,baseline:retentionStats(study.filter(a=>tested.includes(a.topic))),studied:study.length,studyTopics:topics,exact:selected.filter(q=>concepts.has(revisionGroup(q))).length};
}
function retentionOpenButton(token,label){return '<button class="primary" data-token="'+esc(token)+'" onclick="baseOpenQuiz(this.dataset.token)">'+esc(label)+'</button>'}
function retentionStart(parent='',offset=0){
 const d=today(),entries=retentionEntries();
 if(parent){
  const root=s.baseSimulations?.[parent],result=retentionResult(parent);
  if(!root||root.retention?.parent||!result?.finished||!retentionOffsets.includes(offset)||d<add(result.date,offset)){alert('O reteste ainda não está disponível.');return}
  const previous=entries.find(([,x])=>x.retention?.parent===parent&&x.retention?.offset===offset);if(previous){baseOpenQuiz(previous[0]);return}
 }else{
  const previous=entries.find(([,x])=>!x.retention?.parent&&x.date===d);
  if(previous){baseOpenQuiz(previous[0]);return}
 }
 const plan=retentionPlan(parent||null),n=plan.selected.length;
 if(!n){alert(plan.studyTopics.length?'Nenhuma questão inédita disponível nos assuntos deste teste. Importe mais questões do edital; não serão usadas questões repetidas.':'Resolva questões do estudo de hoje primeiro.');return}
 if(n<10&&!confirm('Há somente '+n+' questão(ões) inédita(s) nos assuntos relevantes. Fazer um teste reduzido de '+n+' sem repetir questões?'))return;
 let k=1;while(s.baseSimulations?.[d+'-'+k])k++;const token=d+'-'+k;
 s.baseSimulations??={};
 s.baseSimulations[token]={kind:'retention',date:d,week:top5Week(),mode:'online',ids:plan.selected.map(q=>q.id),online:{answers:{},current:1},retention:{parent:parent||null,offset,topics:plan.topics,concepts:plan.concepts,distribution:plan.distribution,baseline:plan.baseline,exact:plan.exact,studyTopics:plan.studyTopics}};
 if(!save())return;baseOpenQuiz(token);
}
function retentionQuizList(token){
 const entry=s.baseSimulations?.[token];if(entry?.kind!=='retention')return [];
 const idx=revisionIndex().byId,list=entry.ids.map((id,i)=>{const q=idx.get(id);if(!q)return null;const shift=i%q.options.length;return {...q,id:'personal-'+token+'-'+q.id,originalId:q.id,n:i+1,options:q.options.slice(shift).concat(q.options.slice(0,shift)),key:String.fromCharCode(65+(q.key.charCodeAt(0)-65-shift+q.options.length)%q.options.length),source:'Teste independente · '+q.source}}).filter(Boolean);
 const known=new Set(quizBank.map(q=>q.id));for(const q of list)if(!known.has(q.id))quizBank.push(q);return list;
}
function retentionComparison(token){
 const e=s.baseSimulations?.[token],r=retentionResult(token),meta=e?.retention;
 if(!r?.finished||!meta)return '';
 const parent=meta.parent?s.baseSimulations?.[meta.parent]:null;
 // Compare o reteste somente com as questões do teste inicial nos assuntos efetivamente retestados.
 const b=parent?retentionStats((s.quizAttempts||[]).filter(a=>parent.ids.some(id=>a.id==='personal-'+meta.parent+'-'+id)&&meta.topics.includes(a.topic))):meta.baseline;
 const rate=x=>x.total?Math.round(x.safe*100/x.total):null,delta=b?.total?rate(r)-rate(b):null;
 const metric=(label,x)=>'<div class="item"><strong>'+esc(label)+' · '+x.safe+'/'+x.total+' seguros ('+pct(x.safe,x.total)+')</strong><progress value="'+x.safe+'" max="'+(x.total||1)+'"></progress><small>'+x.correct+'/'+x.total+' acertos totais</small></div>';
 return '<section class="card studio-panel"><h2>'+(parent?'Retenção · D+'+meta.offset:'Aprendizagem independente')+'</h2><p>'+esc(meta.topics.map(t=>topic(t)?.name||t).join(' · '))+'</p>'+(b?.total?metric(parent?'Teste imediato (mesmos assuntos)':'Primeiras tentativas durante o estudo',b):'')+metric(parent?'Reteste inédito':'Teste sem consulta',r)+(delta===null?'':'<p><strong>'+ (delta>0?'+':'')+delta+' pontos percentuais</strong> de diferença nos acertos seguros.</p>')+'<p><small>'+meta.exact+'/'+r.total+' questões do mesmo conceito identificado; demais do mesmo assunto. Amostras de dificuldade diferente podem variar. '+(parent?'O reteste mede o desempenho após o intervalo, inclusive com revisões realizadas nesse período.':'O teste imediato não comprova retenção: compare com D+1, D+3 e D+7.')+'</small></p>'+(!parent?retentionFollowups(token,r):'')+'</section>';
}
function retentionFollowups(token,r){
 if(!r?.finished)return '';
 const d=today(),entries=retentionEntries();
 return '<div class="item"><strong>Retestes de retenção</strong>'+retentionOffsets.map(offset=>{
  const due=add(r.date,offset),existing=entries.find(([,e])=>e.retention?.parent===token&&e.retention?.offset===offset),result=existing?retentionResult(existing[0]):null;
  const status=result?.finished?result.safe+'/'+result.total+' seguros · '+fmt(result.date):existing?'Em andamento':due>d?'Agendado':due<d?'Pendente (atrasado)':'Disponível';
  return '<div class="item line between"><div><strong>D+'+offset+' · '+fmt(due)+'</strong><br><small>'+status+'</small></div>'+(existing?retentionOpenButton(existing[0],result?.finished?'Resultado':'Continuar'):due<=d&&due<exam?'<button data-token="'+esc(token)+'" data-offset="'+offset+'" onclick="retentionStart(this.dataset.token,Number(this.dataset.offset))">Retestar</button>':'')+'</div>';
 }).join('')+'</div>';
}
function retentionPanel(){
 const d=today(),entries=retentionEntries(),roots=entries.filter(([,x])=>!x.retention?.parent).sort((a,b)=>b[1].date.localeCompare(a[1].date)),current=roots.find(([,x])=>x.date===d);
 const progress=current?retentionResult(current[0]):null,plan=current?null:retentionPlan();
 const button=current?retentionOpenButton(current[0],progress?.finished?'Ver teste de hoje':'Continuar teste de hoje'):plan.selected.length?'<button class="primary" onclick="retentionStart()">'+(plan.selected.length===10?'Testar se aprendi · 10 inéditas':'Testar se aprendi · '+plan.selected.length+' inéditas')+'</button>':'<button disabled>Testar se aprendi</button>';
 const dueRows=roots.flatMap(([k,e])=>{const r=retentionResult(k);if(!r?.finished)return [];const pending=retentionOffsets.filter(o=>add(r.date,o)<=d&&add(r.date,o)<exam&&!entries.some(([,x])=>x.retention?.parent===k&&x.retention?.offset===o));return pending.map(o=>({k,e,o,due:add(r.date,o)}))}).sort((a,b)=>a.due.localeCompare(b.due));
 return '<section class="card studio-panel"><h2>Testar se aprendi</h2><p>Depois de estudar, resolva 10 questões inéditas dos assuntos praticados, sem consultar respostas. Correção só na entrega.</p>'+button+'<p><small>'+(current?(progress?.finished?'Resultado: '+progress.safe+'/'+progress.total+' acertos seguros.':'Seu rascunho fica salvo.'):plan.studyTopics.length?(plan.selected.length<10?'Há '+plan.selected.length+' inéditas disponíveis. Se faltarem questões, importe mais do banco ou confirme um teste reduzido.':plan.studied+' questões praticadas hoje · teste pronto.'):'Resolva questões do estudo diário para liberar o teste.')+'</small></p>'+(!privateBankCount?'<p><small>Banco privado não carregado neste dispositivo. <button onclick="go(\'Cobertura\')">Conferir banco</button></small></p>':'')+(dueRows.length?'<div class="item"><strong>Retenção pendente · '+dueRows.length+'</strong>'+dueRows.slice(0,3).map(x=>'<div class="line between"><small>D+'+x.o+' · estudo de '+fmt(x.e.date)+'</small><button data-token="'+esc(x.k)+'" data-offset="'+x.o+'" onclick="retentionStart(this.dataset.token,Number(this.dataset.offset))">Retestar</button></div>').join('')+'</div>':'')+(roots.length?'<details><summary>Histórico de testes e retenção ('+roots.length+')</summary>'+roots.map(([k,e])=>{const r=retentionResult(k);return '<div class="item"><div class="line between"><div><strong>'+fmt(e.date)+'</strong><br><small>'+(r?.finished?r.safe+'/'+r.total+' seguros':'Em andamento')+'</small></div>'+retentionOpenButton(k,r?.finished?'Resultado':'Continuar')+'</div>'+retentionFollowups(k,r)+'</div>'}).join('')+'</details>':'')+'</section>';
}
function retentionSundaySave(date){
 const p=retentionPapers.find(x=>x.date===date);if(!p)return;
 const valid=document.getElementById('sunday-valid-'+date),correct=document.getElementById('sunday-correct-'+date);
 const n=Number(valid?.value),c=Number(correct?.value);
 if(!valid?.value||!correct?.value||!Number.isInteger(n)||!Number.isInteger(c)||n<1||n>p.n||c<0||c>n){alert('Informe questões válidas corrigidas e acertos: 0 ≤ acertos ≤ válidas ≤ '+p.n+'.');return}
 s.sundayPractice??={};const old=s.sundayPractice[date]||{};
 s.sundayPractice[date]={...old,valid:n,correct:c,recorded:today(),history:[...(old.history||[]),{valid:n,correct:c,recorded:today()}]};update();
}
function retentionSundayPanel(){
 const d=today(),rows=retentionPapers.map(p=>{
  const record=s.sundayPractice?.[p.date],isToday=d===p.date;
  return '<details class="item" '+(isToday?'open':'')+'><summary><strong>'+fmt(p.date)+' · '+esc(p.name)+'</strong> · '+(record?record.correct+'/'+record.valid+' válidas':isToday?'Hoje':d>p.date?'Pendente':'Agendada')+'</summary><p>'+p.n+' questões na prova original · '+esc(p.note)+'</p><div class="line"><a target="_blank" rel="noopener noreferrer" href="'+esc(p.paper)+'">Abrir prova real</a><a target="_blank" rel="noopener noreferrer" href="'+esc(p.key)+'">Publicações / gabarito oficial</a></div><p><small>Resolva antes de abrir o gabarito. Na página da FURB, procure a prova objetiva e o gabarito oficial. Exclua leis de outros municípios, conteúdos fora do seu edital e questões anuladas; registre as questões válidas corrigidas, inclusive as que deixou em branco.</small></p><div class="line"><label>Válidas corrigidas<input id="sunday-valid-'+p.date+'" type="number" min="1" max="'+p.n+'" value="'+(record?.valid??'')+'"></label><label>Acertos<input id="sunday-correct-'+p.date+'" type="number" min="0" max="'+p.n+'" value="'+(record?.correct??'')+'"></label><button data-date="'+p.date+'" onclick="retentionSundaySave(this.dataset.date)">Salvar resultado</button></div>'+(record?'<p><strong>'+pct(record.correct,record.valid)+'</strong> nas questões válidas · registro de '+fmt(record.recorded)+'</p>':'')+'</details>';
 });
 return '<section class="card studio-panel"><h2>Domingo · provas reais da FURB</h2><p>Uma prova anterior por domingo, separada dos simulados de quarta e sábado. Faça em condições de prova; compare apenas questões compatíveis com o edital.</p>'+rows.join('')+'<div class="item"><strong>24/01/2027 · Prova oficial</strong><br><small>Sem simulado adicional.</small></div></section>';
}
function retentionInstall(){
 const oldList=baseQuizList,oldLabel=splitLabel,oldOnline=examOnlinePanel,oldResults=examResults,oldBasePanel=baseQuizPanel;
 baseQuizList=token=>s.baseSimulations?.[token]?.kind==='retention'?retentionQuizList(token):oldList(token);
 splitLabel=kind=>kind==='retention'?'Teste de aprendizagem e retenção':oldLabel(kind);
 examOnlinePanel=token=>s.baseSimulations?.[token]?.kind==='retention'?top5ExamOnlinePanel(token):oldOnline(token);
 examResults=(token,list,latest)=>s.baseSimulations?.[token]?.kind==='retention'?retentionComparison(token)+top5ExamResults(token,list,latest):oldResults(token,list,latest);
 baseQuizPanel=(full=false)=>retentionPanel()+retentionSundayPanel()+oldBasePanel(full);
}


/* Sprint FURB 02–23/01/2027: a separate, non-destructive study cycle. */
const retaStartDate='2027-01-02', retaEndDate='2027-01-23';
const retaFirst=[
 [['Administração pública e atos',[36,37,38,39]],['Lei Orgânica',[71]]],
 [['Licitações, compras e ética',[40,41,45,46]],['Interpretação e linguagem',[1,2,3,4,5,6,20,21]]],
 [['Redação oficial, protocolo e arquivos',[42,43,44,52,53,54]],['Estatuto dos Servidores',[72]]],
 [['Orçamento, contabilidade e despesa',[47,48,49]],['Aritmética, proporções e medidas',[23,24,25,26,27,28,31,35]]],
 [['Funções administrativas e organização',[50,51,58,59,60]],['Regimento Interno da Câmara',[73]]],
 [['Estoques, patrimônio e pessoal',[55,56,57]],['Ortografia, classes e pontuação',[7,8,9,10,11,12,22]]],
 [['Atendimento e sistemas eletrônicos',[61,62,63,65]],['Plano de Cargos do Legislativo',[74]]],
 [['Informática, segurança e sigilo',[64,66,67,68]],['Sintaxe, concordância, regência e crase',[13,14,15,16,17,18,19]]],
 [['Equipamentos e conhecimentos técnicos',[69,70]],['Conjuntos, lógica e probabilidade',[29,30,32,33,34]]]
];
const retaMockDates=['2027-01-06','2027-01-09','2027-01-13','2027-01-16','2027-01-20'];
const retaMilestones=[['2027-01-07',32],['2027-01-14',38],['2027-01-21',44],['2027-01-23',47]];
const retaCatalogCache=new Map();
const retaSecondary=['leg','pt','leg','rlm','leg','pt','leg','pt','leg','rlm','leg','pt','leg'];
function retaActive(d=today()){return d>=retaStartDate&&d<=retaEndDate}
function retaPreview(){return today()==='2027-01-01'}
function retaIndex(d){return Math.round((Date.parse(d+'T12:00:00Z')-Date.parse(retaStartDate+'T12:00:00Z'))/86400000)}
function retaPhase(d){return d<='2027-01-10'?'Cobertura inicial':d<='2027-01-17'?'Consolidação':d===retaEndDate?'Revisão leve':'Reta final'}
function retaMockSlot(d){return retaMockDates.includes(d)?(splitDay(d)===3?1:2):0}
function retaUnits(ids){const set=new Set(ids);return baseUnits().filter(u=>set.has(u.topic))}
function retaBlocks(d=today(),ranking=null){
 if(!retaActive(d))return [];
 const n=retaIndex(d);
 if(n<retaFirst.length)return retaFirst[n].map(([label,nums])=>({label,ids:nums.map(x=>'furb-'+x),group:splitGroup('furb-'+nums[0])}));
 const saved=s.retaDays?.[d];
 if(Array.isArray(saved)&&saved.length===2&&saved.every(b=>Array.isArray(b.ids)&&b.ids.every(strategyTopicOK)))return saved;
 const group=retaSecondary[n-9]||'leg';
 if(d!==today())return [{label:'Específicos · lacunas prioritárias',group:'esp',ids:[]},{label:dominioLabels[group]+' · lacunas prioritárias',group,ids:[]}];
 const rank=ranking||strategyRanking(),groups=['esp',group];
 return groups.map(g=>{
  const rows=rank.filter(r=>r.group===g);
  const uncovered=r=>retaUnits([r.id]).some(u=>!baseCovered(u));
  const sorted=rows.slice().sort((a,b)=>d<='2027-01-17'?(Number(uncovered(b))-Number(uncovered(a))||b.score-a.score):(Number(b.n>0&&b.bad>0)-Number(a.n>0&&a.bad>0)||Number(baseCovered(retaUnits([b.id])[0]))-Number(baseCovered(retaUnits([a.id])[0]))||b.score-a.score));
  const ids=sorted.slice(0,d===retaEndDate?1:2).map(r=>r.id);
  return {label:dominioLabels[g]+' · '+(d<='2027-01-17'?'consolidar lacunas':'recuperar erros e P1'),group:g,ids};
 });
}
function retaLock(d=today()){
 const b=retaBlocks(d);if(retaIndex(d)>=9&&!s.retaDays?.[d]&&b.every(x=>x.ids.length)){s.retaDays??={};s.retaDays[d]=b;save()}return b;
}
function retaPracticeStats(d=today()){
 const dailyIds=new Set(Object.entries(s.revisionBatches||{}).filter(([,b])=>b.group==='day').flatMap(([token,b])=>(b.items||[]).map(x=>revisionCopyId(token,x.id))));
 const latest=new Map();
 for(const a of s.quizAttempts||[]){if(a.date!==d||!strategyTopicOK(a.topic)||dailyIds.has(a.id))continue;const id=a.baseQuestion||originalQuestion(a.id);if(id)latest.set(id,a)}
 return latest;
}
function retaTarget(d=today()){
 const capacity=cap(d);if(!capacity)return 0;
 if(d===retaEndDate)return capacity>=120?20:capacity>=60?10:5;
 if(retaMockSlot(d)&&capacity>=240)return 50;
 if(capacity>=300)return 60;if(capacity>=240)return 50;if(capacity>=180)return 40;if(capacity>=120)return 25;if(capacity>=60)return 10;return 5;
}
function retaMockEntry(d=today()){
 const slot=retaMockSlot(d);return slot?top5SimEntries(baseWeek(d)).find(([,e])=>e.slot===slot):null;
}
function retaTargets(d=today(),blocks=retaBlocks(d)){
 const total=retaTarget(d),first=Math.ceil(total*.6/5)*5;
 return blocks.map((b,i)=>({...b,target:i===0?Math.min(first,total):Math.max(0,total-first)}));
}
function retaCounts(d=today(),blocks=retaTargets(d)){
 const attempts=retaPracticeStats(d);
 return blocks.map(b=>({...b,done:[...attempts.values()].filter(a=>b.ids.includes(a.topic)).length}));
}
function retaDailyGoals(){
 const d=today(),total=retaTarget(d),blocks=retaTargets(d),attempts=[...retaPracticeStats(d).values()],sim=retaMockSlot(d)&&cap(d)>=240;
 const allocations=sim?[10,5,10,25]:top5Rules.map(([g])=>blocks.filter(b=>b.group===g).reduce((n,b)=>n+b.target,0));
 return {total,rate:null,rows:top5Rules.map(([g,label],i)=>({g,label,target:allocations[i],done:attempts.filter(a=>splitGroup(a.topic)===g).length}))};
}
function retaMark(id,section=''){
 if(!strategyTopicOK(id)||!topic(id)|| (section&&!legSections[id]?.some(r=>r[0]===section)))return;
 if(legSections[id]&&!section)return;
 retaLock();baseConfirm(id,section);if(top5AddD3())save();update();
}
function retaOpen(id){retaLock();dominioOpen(id)}
function retaQuestions(ids,limit,excluded=new Set()){
 const h=strategyHistory(),used=new Set(excluded),stems=new Set(),chosen=[],pools=ids.map(id=>strategyDistinct(strategyPool(id),h,used,Math.min(limit,80)));
 while(chosen.length<limit&&pools.some(p=>p.length)){
  for(const p of pools){
   if(chosen.length>=limit)break;
   while(p.length){const q=p.shift(),stem=reviewStem(q);if(used.has(q.id)||stems.has(stem))continue;used.add(q.id);stems.add(stem);chosen.push(q);break}
  }
 }
 return chosen;
}
function retaTrain(slot){
 if(!retaActive()||![0,1].includes(slot))return;
 const d=today(),b=retaLock()[slot];if(!b?.ids.length)return;
 const group='top5-reta-'+d+'-'+slot;
 const existing=Object.entries(s.revisionBatches||{}).reverse().find(([k,v])=>v.group===group&&revisionProgress(k).done<revisionProgress(k).total);
 if(existing){quizSet('revision:'+existing[0]);return}
 const stats=retaPracticeStats(d),done=[...stats.values()].filter(a=>b.ids.includes(a.topic)).length,target=retaTargets(d)[slot].target;
 const limit=Math.min(15,Math.max(5,target-done)),excluded=new Set(stats.keys());
 const daily=revisionExisting('day');if(daily)for(const x of s.revisionBatches[daily].items)excluded.add(x.id);
 const chosen=retaQuestions(b.ids,limit,excluded);
 if(!chosen.length){alert('Não há mais questões distintas disponíveis neste bloco hoje. Abra os roteiros, a revisão ou confira seu banco privado.');return}
 s.revisionBatches??={};let n=1;while(s.revisionBatches[d+'-'+n])n++;
 const token=d+'-'+n;
 s.revisionBatches[token]={date:d,group,items:chosen.map(q=>({id:q.id,target:revisionGroup(q)})),reta:{date:d,slot,label:b.label}};
 if(save())quizSet('revision:'+token);
}
function retaMockOpen(d=today()){
 if(!retaMockSlot(d)||d>today())return;
 const old=retaMockEntry(d);if(old){baseOpenQuiz(old[0]);return}
 if(baseWeek(d)!==baseWeek()){alert('Este simulado não foi iniciado naquela semana. Abra o simulado da semana atual; o histórico continua salvo.');return}
 top5Full(retaMockSlot(d));
}
function retaMockPanel(){
 const rows=retaMockDates.map(d=>{
  const e=retaMockEntry(d),p=e&&examProgress(e[0]);
  const status=p?.finished?'Concluído':p?.saved?p.saved+'/'+p.total+' salvas':e?'Iniciado':d<today()?'Não iniciado':d===today()?'Hoje':'Programado';
  return '<div class="item line between"><div><strong>'+fmt(d)+' · 50 questões</strong><br><small>'+status+' · '+(d<='2027-01-10'?'diagnóstico':d<='2027-01-17'?'consolidação':'ensaio final')+'</small></div>'+(e||d<=today()&&baseWeek(d)===baseWeek()?'<button '+(d===today()?'class="primary" ':'')+'data-date="'+d+'" onclick="retaMockOpen(this.dataset.date)">'+(p?.finished?'Resultado':e?'Continuar':'Gerar')+'</button>':'')+'</div>';
 });
 return '<section class="card studio-panel"><h2>Simulados da reta final</h2><p>50 questões · 4h · nota ponderada e acertos sem chute. Em dia de prova completa, ela substitui a meta de treino geral; mantenha apenas uma passagem breve pelos roteiros se houver tempo.</p>'+rows.join('')+'<small>23/01: revisão leve. 24/01: prova oficial.</small></section>';
}
function retaMilestonePanel(){
 const results=finalFullResults().filter(v=>v.date>=retaStartDate),last=results.at(-1),raw=v=>sum(v.rows,'ok'),safe=v=>sum(v.rows,'safe'),next=retaMilestones.find(([d])=>d>=today())||retaMilestones.at(-1);
 return '<section class="card studio-panel final-goal"><div class="studio-section-head"><div><h2>Meta TOP 5 · evolução</h2><small>Alvos de treinamento, não nota de corte nem chance de aprovação.</small></div><span class="tag">47/50</span></div><div class="final-goal-metrics"><div><small>Último simulado desde 02/01</small><strong>'+(last?raw(last)+'/50':'—')+'</strong><small>'+(last?safe(last)+' acertos seguros':'Ainda sem resultado')+'</small></div><div><small>Meta até '+fmt(next[0])+'</small><strong>'+next[1]+'/50</strong><small>'+(last?Math.max(0,next[1]-raw(last))+' acertos a recuperar':'Faça o primeiro simulado')+'</small></div><div><small>Nota ponderada</small><strong>'+(last?top5Fmt(last.score):'—')+'</strong><small>Meta independente 9,30–9,50 / 10</small></div></div><div class="final-goal-weeks">'+retaMilestones.map(([date,goal])=>{const hit=results.some(v=>v.date<=date&&raw(v)>=goal);return '<div class="final-goal-week '+(date===next[0]?'current':'')+'"><small>'+fmt(date)+'</small><strong>'+goal+'/50</strong><span>'+ (hit?'Atingida':date<today()?'Prazo passou':'Meta')+'</span></div>'}).join('')+'</div><button onclick="go(\'Desempenho\')">Ver diagnóstico e histórico completo</button></section>';
}
function retaUnitRow(u,allow){
 const done=baseCovered(u),id=esc(u.topic),sec=esc(u.legSection||'');
 return '<div class="item line between"><div><strong>'+esc(u.name)+'</strong><br><small>'+(done?'Contato confirmado':'Pendente · confirme só após recuperar a regra sem consulta')+'</small></div>'+(!done&&allow?'<button data-id="'+id+'" data-section="'+sec+'" onclick="retaMark(this.dataset.id,this.dataset.section)">Confirmar estudo</button>':done?'<span class="studio-good">Estudado</span>':'')+'</div>';
}
function retaBlockCard(b,i,d=today(),compact=false){
 const units=retaUnits(b.ids),covered=units.filter(baseCovered).length,isNow=d===today(),allow=d<=today()&&retaActive(),stats=isNow?{done:[...retaPracticeStats(d).values()].filter(a=>b.ids.includes(a.topic)).length,target:i===0?Math.min(retaTarget(d),Math.ceil(retaTarget(d)*.6/5)*5):Math.max(0,retaTarget(d)-Math.ceil(retaTarget(d)*.6/5)*5)}:null;
 const items=b.ids.map(id=>{const t=topic(id);if(!t)return '';
  const us=retaUnits([id]),isLeg=!!legSections[id],pool=strategyPool(id).length;
  return '<div class="item"><div class="line between"><div><strong>'+esc(t.name)+'</strong><br><small>'+pool+' questões disponíveis · '+us.filter(baseCovered).length+'/'+us.length+' itens confirmados</small></div><button data-id="'+esc(id)+'" onclick="retaOpen(this.dataset.id)">Abrir roteiro</button></div>'+(isLeg?'<details><summary>Subtópicos da lei ('+us.length+')</summary>'+us.map(u=>retaUnitRow(u,allow)).join('')+'</details>':!baseCovered(us[0])&&allow?'<button data-id="'+esc(id)+'" onclick="retaMark(this.dataset.id)">Confirmei o estudo deste assunto</button>':'')+'</div>';
 }).join('');
 return '<section class="card studio-panel"><div class="studio-section-head"><div><small>Bloco '+(i+1)+' · '+esc(dominioLabels[b.group]||'')+'</small><h2>'+esc(b.label)+'</h2></div><span class="tag">'+covered+'/'+units.length+'</span></div>'+(units.length?'<progress value="'+covered+'" max="'+units.length+'"></progress>':'<p>Selecionado por lacunas e desempenho quando chegar o dia.</p>')+(stats&&cap(d)&&!retaMockSlot(d)?'<p><small>'+stats.done+'/'+stats.target+' questões distintas deste bloco hoje.</small></p>':'')+(isNow&&b.ids.length?'<div class="line"><button class="primary" data-slot="'+i+'" onclick="retaTrain(Number(this.dataset.slot))">Praticar bloco · até 15 questões</button></div>':'')+(compact?'<details><summary>Assuntos e confirmação de estudo</summary>'+items+'</details>':items)+'</section>';
}
function retaSchedule(){
 return '<section class="card studio-panel"><h2>Cronograma · 02 a 23/01</h2><p>02–10: primeira passagem pelos 74 tópicos cadastrados (duas frentes temáticas por dia, incluindo vários assuntos relacionados). 11–17: lacunas e consolidação. 18–22: erros, retenção e simulados. 23: revisão leve.</p>'+Array.from({length:22},(_,i)=>{const d=add(retaStartDate,i),bs=retaBlocks(d),u=retaUnits(bs.flatMap(b=>b.ids)),done=u.filter(baseCovered).length;
  return '<div class="item line between"><div><strong>'+fmt(d)+' · '+retaPhase(d)+'</strong><br><small>'+esc(bs.map(b=>b.label).join(' / '))+(retaMockSlot(d)?' · simulado completo':'')+'</small></div><div class="line">'+(u.length?'<span class="tag">'+done+'/'+u.length+'</span>':'')+'<button data-date="'+d+'" onclick="retaOpenDate(this.dataset.date)">Ver dia</button></div></div>';
 }).join('')+'</section>';
}
function retaOpenDate(d){if(!retaActive(d))return;selected=d;month=d.slice(0,7);go('Calendário')}
function retaDayPanel(d){
 const bs=retaBlocks(d);
 return '<section class="card studio-panel"><h2>'+retaPhase(d)+' · '+fmt(d)+'</h2><p>'+(d===retaEndDate?'Só revisão leve e descanso.':retaMockSlot(d)?'Simulado completo é a prioridade. Faça uma passagem breve pelos blocos se couber no tempo.':'P1 → questões → correção → recuperar sem consulta. Confirme o estudo por assunto; não equivale a domínio.')+'</p>'+(retaMockSlot(d)?'<button onclick="go(\'Simulados\')">Simulado do dia</button>':'')+'</section>'+bs.map((b,i)=>retaBlockCard(b,i,d,true)).join('');
}
function retaHome(){
 const actual=today(),preview=retaPreview(),d=preview?retaStartDate:actual,rank=strategyRanking(),blocks=retaBlocks(d,rank),all=baseUnits().filter(u=>strategyTopicOK(u.topic)),checked=all.filter(baseCovered).length,prevIds=retaFirst.slice(0,Math.max(0,Math.min(retaIndex(d),retaFirst.length))).flatMap(x=>x.flatMap(b=>b[1].map(n=>'furb-'+n))),miss=retaUnits(prevIds).filter(u=>!baseCovered(u)).length;
 const practice=preview?new Map():retaPracticeStats(d),target=retaTarget(d),review=preview?null:revisionDailyStatus(),left=24-Number(d.slice(-2)),sim=retaMockSlot(d),entry=sim&&retaMockEntry(d),simDone=entry&&examProgress(entry[0]).finished;
 const title=preview?'Amanhã começa a reta final':sim&&!simDone?'Simulado completo de hoje':d===retaEndDate?'Última revisão, sem maratona':cap(d)?'Comece pelo bloco de Específicos':'Dia sem meta obrigatória';
 return '<div class="studio-home"><div class="studio-page-head"><div><div class="studio-heading-date">'+fmt(d)+' · '+left+' dias até a prova</div><h1>Reta final FURB</h1><p>'+retaPhase(d)+' · prova dia 24/01</p></div>'+(!preview?'<label class="studio-time-control">Tempo disponível<select onchange="setDailyTime(this.value)">'+[...new Set([0,30,60,120,180,210,240,300,360,cap(d)])].sort((a,b)=>a-b).map(v=>'<option value="'+v+'" '+(v===cap(d)?'selected':'')+'>'+studioMinutes(v)+'</option>').join('')+'</select></label>':'')+'</div><section class="studio-hero"><div class="studio-hero-content"><h2>'+title+'</h2><p>'+(preview?'22 dias de preparação · seu progresso anterior permanece intacto.':sim?'50 questões em condições de prova · correção de erros e chutes.':target?'Meta de '+target+' questões distintas + até 10 de revisão. Ajuste o tempo quando precisar.':'Sem cobrança de questões. Retome quando puder.')+'</p><div class="studio-hero-actions">'+(preview?'<button class="primary" onclick="retaOpenDate(\'2027-01-02\')">Ver plano de amanhã</button>':sim&&!simDone?'<button class="primary" onclick="retaMockOpen()">Abrir simulado</button>':target?'<button class="primary" onclick="retaTrain(0)">Começar bloco 1</button>':'')+(!preview&&studioLastQuiz()&&!studioIsExpired(studioLastQuiz())?'<button onclick="studioResumeQuiz()">Retomar lista anterior</button>':'')+'</div></div><div class="studio-ring-wrap"><div class="studio-ring" style="--completion:'+(target?Math.min(100,Math.round(practice.size/target*100)):0)+'%"><div><strong>'+practice.size+'/'+target+'</strong><small>questões</small></div></div><div><strong>'+checked+'/'+all.length+' itens estudados</strong><small>Contato confirmado, não domínio</small></div></div></section>'+(!preview&&miss?'<section class="card studio-panel"><div class="line between"><strong>'+miss+' itens anteriores ainda sem contato confirmado</strong><button onclick="go(\'Cobertura\')">Conferir lacunas</button></div><small>Não acumule metas diárias. Retome os mais importantes nos blocos de consolidação a partir de 11/01.</small></section>':'')+'<div class="studio-two">'+blocks.map((b,i)=>retaBlockCard(b,i,d)).join('')+'</div>'+(!preview?'<div class="studio-two">'+reviewDailyCard(review,true)+retentionPanel()+'</div>':'')+retaMilestonePanel()+retaMockPanel()+'<details class="card studio-panel"><summary><strong>Ver todos os dias do cronograma</strong></summary>'+retaSchedule()+'</details><div class="line"><button onclick="go(\'Ciclos\')">Ciclo e registro de estudo</button><button onclick="go(\'Edital\')">Edital</button><button onclick="go(\'Caderno de erros\')">Caderno de erros</button></div>'+(!privateBankCount?'<section class="studio-bank-notice"><div><strong>Banco privado não carregado neste dispositivo</strong><small>Importe seu JSON original para ampliar as questões. Seu histórico continua salvo.</small></div><button onclick="go(\'Cobertura\')">Conferir banco</button></section>':'')+'</div>';
}
function retaInstall(){
 const oldStudyToday=studyToday,oldTop5Sim=top5SimPanel,oldHome=strategyHome,oldTargets=top5DailyTargets,oldNext=strategyNext,oldPlanList=planList,oldReplan=replan,oldSim=baseQuizPanel,oldCoach=coachPanel,oldSchedule=splitSchedulePanel,oldReviewLimit=reviewLimit,oldTime=setDailyTime,oldTitle=revisionGroupTitle,oldEnd=revisionEnd,oldQuiz=quizPanel,oldBlocks=quizDailyBlocks;
 finalGoal.milestones=[['2027-01-07',7],['2027-01-14',8],['2027-01-21',8.8],['2027-01-23',9.3]];
 strategyHome=()=>retaActive()||retaPreview()?retaHome():oldHome();
 top5DailyTargets=()=>retaActive()?retaDailyGoals():oldTargets();
 strategyNext=(group=null,goals=top5DailyTargets(),ranking=strategyRanking())=>{
  if(retaActive()){const ids=new Set(retaBlocks(today(),ranking).filter(b=>!group||b.group===group).flatMap(b=>b.ids));const match=ranking.filter(r=>ids.has(r.id)&&r.pool.length&&!r.finishedToday);if(match.length)return match[0]}
  return oldNext(group,goals,ranking);
 };
 planList=d=>retaActive(d)?retaDayPanel(d):oldPlanList(d);
 studyToday=(d=today())=>retaActive(d)?'':oldStudyToday(d);
 top5SimPanel=()=>retaActive()||retaPreview()?top5HistoryPanel():oldTop5Sim();
 // Keep the previous cycle and every old list/draft in storage; this cycle is derived independently.
 replan=(silent=false)=>{if(!retaActive()&&!retaPreview())return oldReplan(silent);update();if(!silent)alert('Cronograma de janeiro atualizado pelo seu tempo e desempenho. Os registros anteriores continuam salvos.')};
 setDailyTime=v=>{if(retaActive()&&[0,30,60,120,180,210,240,300,360].includes(Number(v))){s.days[today()]={...s.days[today()],limit:Number(v)};update();return}return oldTime(v)};
 reviewLimit=()=>retaActive()?10:oldReviewLimit();
 baseQuizPanel=(full=false)=>retaActive()||retaPreview()?retaMockPanel()+'<details class="card"><summary>Testes de retenção, provas anteriores e histórico original</summary>'+oldSim(full)+'</details>':oldSim(full);
 coachPanel=()=>retaActive()||retaPreview()?retaMilestonePanel()+oldCoach():oldCoach();
 splitSchedulePanel=()=>retaActive()||retaPreview()?retaSchedule():oldSchedule();
 revisionGroupTitle=g=>typeof g==='string'&&g.startsWith('top5-reta-')?'Reta final · bloco '+(Number(g.at(-1))+1):oldTitle(g);
 revisionEnd=(token,scope,latest)=>{const body=oldEnd(token,scope,latest),b=s.revisionBatches?.[token]?.reta;
  return b?body+'<section class="card"><h2>'+esc(b.label)+'</h2><p>Confira o que consegue explicar sem consulta e confirme os assuntos no plano.</p><button class="primary" onclick="go(\'Início\')">Voltar ao plano</button>'+(b.date===today()?'<button data-slot="'+b.slot+'" onclick="retaTrain(Number(this.dataset.slot))">Mais questões deste bloco</button>':'')+'</section>':body};

 // Daily catalog follows the sprint. Retain a legacy list if there is an existing active draft.
 quizDailyBlocks=(d=today())=>{
  if(!retaActive(d))return oldBlocks(d);
  if(d!==today())return [];
  const drafts=Object.entries(s.quizDrafts||{}).filter(([k,a])=>(k==='dia'||k.startsWith('bloco:'))&&a.date===d&&a.current);
  const old=drafts.length?oldBlocks(d):[],legacy=old.filter(b=>studioDraftFor('bloco:'+b.id)?.date===d&&studioDraftFor('bloco:'+b.id)?.current);
  const existing=studioDraftFor('dia');if(existing?.date===d&&existing.current&&old.some(b=>b.questionIds.includes(existing.current))&&!s.retaQuestionLists?.[d])return old;
  const blocks=appReady&&page==='Questões'&&(quizTopic==='dia'||quizTopic.startsWith('bloco:reta-'))?retaLock(d):retaBlocks(d),target=retaTargets(d,blocks),saved=s.retaQuestionLists?.[d]||{},result=[];
  for(let i=0;i<blocks.length;i++){
   const b=blocks[i],id='reta-'+d+'-'+i,keep=Array.isArray(saved[i])?saved[i]:null;
   const budget=Math.max(5,Math.min(30,target[i].target)),cacheKey=[d,i,b.ids.join(','),budget,allBase().length].join(':');
   let questionIds=keep||retaCatalogCache.get(cacheKey);if(!questionIds){questionIds=retaQuestions(b.ids,budget).map(q=>q.id);retaCatalogCache.set(cacheKey,questionIds)}
   if(questionIds.length){
    result.push({id,topic:b.ids[0],label:b.label,date:d,questionIds,minutes:0});
    // Record the list only after the private bank has had a chance to load.
    if(!keep&&appReady&&page==='Questões'&&(quizTopic==='dia'||quizTopic==='bloco:'+id)){
     s.retaQuestionLists??={};s.retaQuestionLists[d]??={};s.retaQuestionLists[d][i]=questionIds;save();
    }
   }
  }
  return result.concat(legacy);
 };
 quizPanel=()=>{const body=oldQuiz();return retaActive()&&!quizTopic.startsWith('personal:')?'<section class="card studio-panel"><div class="line between"><strong>Treino da reta final · '+fmt(today())+'</strong><button onclick="go(\'Início\')">Plano de hoje</button></div><div class="line"><button data-slot="0" onclick="retaTrain(0)">Bloco 1 · Específicos</button><button data-slot="1" onclick="retaTrain(1)">Bloco 2 · segunda frente</button></div></section>'+body:body};
}
