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
 top5Install();
}
function studioHome(){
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
 const reviewPanel='<section class="card studio-panel"><div class="studio-section-head"><div><h2>Revisões pendentes</h2><small>Erros, chutes e conteúdos anteriores</small></div><span class="tag">'+dues.length+' assuntos</span></div><div class="studio-review-meter"><div><strong>'+daily.done+'/'+daily.total+'</strong><small>Questões da revisão diária</small></div><progress value="'+daily.done+'" max="'+(daily.total||1)+'"></progress></div>'+dues.slice(0,4).map(r=>'<button class="studio-review-row" data-rev-group="'+esc(r.key)+'" onclick="openRevision(this.dataset.revGroup)"><span class="studio-review-dot '+(r.needs?'needs':'')+'"></span><span><strong>'+esc(r.title)+'</strong><small>'+esc(r.subject)+' · '+r.poolSize+' questões</small></span><span class="studio-row-arrow">'+studioIcon('arrow')+'</span></button>').join('')+(!dues.length?'<p class="studio-empty">Nenhuma revisão vencida neste momento.</p>':'')+'<div class="studio-panel-foot">'+(daily.done<daily.total?revisionButton('day',daily.done?'Continuar revisão':'Começar revisão'):'')+btn("go('Flashcards')",'Ver todos os assuntos')+'</div></section>';
 const nextday=day<=3?'Quarta-feira':'Sábado',nexttitle=top5Active()?'Simulado completo':nextday==='Quarta-feira'?'Português e Legislação':'Conhecimentos Específicos';
 return '<div class="studio-home"><div class="studio-page-head"><div><div class="studio-heading-date">'+esc(weekday)+'</div><h1>Hoje</h1><p>Seu plano de estudos, em um só lugar.</p></div><label class="studio-time-control">Tempo disponível<select onchange="setDailyTime(this.value)">'+[...new Set([60,120,180,210,240,360,goal])].sort((a,b)=>a-b).map(v=>'<option value="'+v+'" '+(v===goal?'selected':'')+'>'+studioMinutes(v)+'</option>').join('')+'</select></label></div><section class="studio-hero"><div class="studio-hero-content"><div class="studio-eyeline"><span></span> PRÓXIMO PASSO</div><h2>'+esc(heroTitle)+'</h2><p>'+esc(heroDetail)+'</p><div class="studio-hero-actions">'+btn(heroAction,pending?'Abrir tarefa':isSim&&!simDone?'Abrir simulado':daily.done<daily.total?'Revisar agora':'Abrir',true)+(resume?btn("studioResumeQuiz()",'Continuar de onde parei'):'')+'</div></div><div class="studio-ring-wrap"><div class="studio-ring" style="--completion:'+progress+'%"><div><strong>'+progress+'%</strong><small>do dia</small></div></div><div><strong>'+doneCount+' de '+todoCount+' tarefas</strong><small>Concluídas hoje</small></div></div></section><div class="studio-metrics">'+metric('Tempo estudado',studioMinutes(studyMin),goal?pctTime+'% da meta de '+studioMinutes(goal):'Sem meta de tempo','clock')+metric('Questões respondidas',answered,safe+' '+(safe===1?'acerto seguro online':'acertos seguros online'),'book')+metric('Revisões pendentes',dues.length,daily.done+'/'+daily.total+' questões da revisão diária','refresh')+'</div>'+top5HomePanel()+'<div class="studio-two">'+planPanel+reviewPanel+'</div><div class="studio-two studio-bottom-panels"><section class="card studio-panel"><div class="studio-section-head"><h2>Cobertura do edital</h2>'+studioIcon('target')+'</div><div class="studio-coverage"><strong>'+covered+'<small> / '+units.length+'</small></strong><span>assuntos estudados</span></div><progress value="'+covered+'" max="'+(units.length||1)+'"></progress><div class="studio-panel-foot">'+btn("go('Cobertura')",'Ver banco e cobertura')+'</div></section><section class="card studio-panel"><div class="studio-section-head"><h2>'+((isSim&& !simDone)?'Simulado de hoje':'Próximos simulados')+'</h2>'+studioIcon('clipboard')+'</div><h3>'+nexttitle+'</h3><p>'+nextday+(top5Active()?' · 50 questões': ' · 30 questões'+(nextday==='Quarta-feira'?' (15 + 15)':''))+'</p><small>Domingo: prova antiga da banca (opcional).</small><div class="studio-panel-foot">'+btn("go('Simulados')",'Abrir simulados')+'</div></section></div>'+(!privateBankCount?'<div class="studio-bank-notice"><div><strong>Banco privado não encontrado neste dispositivo</strong><small>Importe seu JSON para carregar as questões das apostilas; o histórico permanece salvo.</small></div>'+btn("go('Cobertura')",'Conferir banco')+'</div>':'')+'</div>';
}
function studioSettings(){
 const groups=[['Planejamento',[['Ciclos','Organizar os estudos e replanejar'],['Calendário','Ver tarefas por data'],['Edital','Marcar assuntos estudados'],['Minha rotina','Tempo disponível e dias de descanso'],['Cobertura','Banco e cobertura por tópico']]],['Ferramentas de estudo',[['Macetes','Resumo de regras e estratégias'],['Glossário','Definições de termos'],['Materiais','Biblioteca e referências'],['Revisões','Calendário de revisão espaçada'],['Caderno de erros','Histórico e classificação dos erros'],['Raio-X','Diagnóstico de desempenho']]],['Dados e aplicativo',[['Backup','Backup, restauração e sincronização']]]];
 return heading('Configurações','Ferramentas extras, planejamento e seus dados.')+groups.map(([name,items])=>'<section class="card studio-panel"><h2>'+name+'</h2><div class="studio-settings-grid">'+items.map(([p,sub])=>'<button class="studio-settings-item" data-page="'+esc(p)+'" onclick="go(this.dataset.page)"><div class="studio-metric-icon">'+studioIcon(studioIcons[p])+'</div><span><strong>'+esc(pageNames[p]||p)+'</strong><small>'+esc(sub)+'</small></span>'+studioIcon('arrow')+'</button>').join('')+'</div></section>').join('')+finalPanel()+'<div class="card"><h2>Modo foco e aplicativo</h2><div class="line"><button onclick="toggleFocus()">'+(s.focusMode?'Desativar':'Ativar')+' modo foco</button><button onclick="installApp()">Instalar app</button></div></div>'+bankImportPanel()+'<div class="card"><h2>Backup antes da atualização</h2><p>A primeira abertura guarda uma cópia do progresso anterior neste navegador. O banco privado continua no armazenamento original.</p><div class="line"><button onclick="studioExportBefore()">Baixar cópia anterior</button><button onclick="studioExportBank()">Exportar banco privado</button><button onclick="go(\'Backup\')">Backup atual e nuvem</button></div></div>'+splitSchedulePanel();
}


/* Operação TOP 5 — 20/12/2026 a 23/01/2027. Utiliza o histórico e o banco existentes. */
const top5Rules=[['pt','Português',10,15],['rlm','Raciocínio lógico',5,15],['leg','Legislação municipal',10,15],['esp','Conhecimentos específicos',25,25]];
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
 const pool=top5Available(),h=bankHistory(),chosen=[],missing=[];
 for(const [g,label,n] of top5Rules){const part=splitTake(pool.filter(q=>splitGroup(q.topic)===g),n,h);if(part.length!==n)missing.push(label+': '+part.length+'/'+n);chosen.push(...part)}
 if(missing.length){alert('Banco insuficiente para uma prova completa. Importe o banco original.\n'+missing.join('\n'));return}
 if(!confirm('Gerar simulado completo de 50 questões? Inclui assuntos ainda não estudados para diagnosticar lacunas. As questões vêm do banco atual; não é prova oficial.'))return;
 s.baseSimulations??={};let n=1;while(s.baseSimulations[today()+'-'+n])n++;
 const token=today()+'-'+n;
 s.baseSimulations[token]={ids:chosen.map(q=>q.id),date:today(),week:top5Week(),kind:'full',slot,mode:'online'};
 save();baseOpenQuiz(token);
}
function top5Score(list,latest){
 const rows=top5Rules.map(([g,label,n,w])=>{const qs=list.filter(q=>splitGroup(q.topic)===g),ok=qs.filter(q=>latest.get(q.id)?.ok).length,safe=qs.filter(q=>{const a=latest.get(q.id);return a?.ok&&!a.guess}).length;return {g,label,n,w,total:qs.length,ok,safe,points:ok*w/100}});
 const valid=list.length===50&&latest.size===50&&rows.every(r=>r.total===r.n);
 return {valid,rows,score:sum(rows,'points'),safe:rows.reduce((n,r)=>n+r.safe*r.w/100,0)};
}
function top5ScorePanel(list,latest){
 const v=top5Score(list,latest);if(!v.valid)return '';
 return '<section class="card studio-panel"><h2>Nota ponderada · edital 001/2026</h2><div class="metric">'+top5Fmt(v.score)+' / 10</div><p>'+top5Fmt(v.safe)+' pontos em acertos seguros · '+(v.score>=6?'atingiu o mínimo de 6,00':'abaixo do mínimo de 6,00')+' · meta de treino: 9,00+</p>'+v.rows.map(r=>'<div class="item"><strong>'+r.label+' · '+r.ok+'/'+r.n+' · '+top5Fmt(r.points)+'/'+top5Fmt(r.n*r.w/100)+'</strong><progress max="'+r.n+'" value="'+r.ok+'"></progress><small>'+r.safe+' seguros</small></div>').join('')+'<small>Nota de treino, não previsão de classificação. <a href="https://concursos.furb.br/informacoes/581" target="_blank" rel="noopener">Edital, item 7.1</a></small></section>';
}
function top5DailyTargets(){
 const d=today(),capacity=cap(d),recent=(s.quizAttempts||[]).filter(a=>a.date>=add(d,-7)&&a.date<d),rate=recent.length?recent.filter(a=>a.ok&&!a.guess).length/recent.length:null;
 const simDay=[3,6].includes(splitDay(d));
 let total=capacity<=0?0:Math.min(60,Math.max(5,Math.round(capacity/5/5)*5));
 if(rate!==null&&rate<.65)total=Math.max(capacity?5:0,Math.floor(total*.8/5)*5);
 if(simDay&&capacity>=120)total=50;
 const allocations=simDay&&total===50?[10,5,10,25]:[Math.floor(total*.15),Math.floor(total*.10),Math.floor(total*.15),0];
 if(!(simDay&&total===50))allocations[3]=total-allocations[0]-allocations[1]-allocations[2];
 const attempts=(s.quizAttempts||[]).filter(a=>a.date===d);
 return {total,rate,rows:top5Rules.map(([g,label],i)=>({g,label,target:allocations[i],done:attempts.filter(a=>a.topic&&splitGroup(a.topic)===g).length}))};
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
 const sections=e.kind==='full'?top5Rules.map(([g,label])=>[g,label]):e.kind==='pl'?[['pt','Português'],['leg','Legislação']]:[['esp','Conhecimentos Específicos']];
 const nav=sections.map(([group,label])=>'<div><strong>'+label+'</strong><div class="exam-nav">'+list.filter(x=>splitGroup(x.topic)===group).map(x=>{const a=answers[x.originalId],old=latest.has(x.id),state=old?'Respondida anteriormente':a?.blank?'Em branco':a?.choice?(a.guess?'Marcada como chute':'Respondida'):'Não respondida';return '<button class="'+(x.n===q.n?'exam-current ':'')+(old||a?.choice?'exam-answered ':a?.blank?'exam-blank ':'')+(a?.guess?'exam-guessed':'')+'" data-token="'+esc(token)+'" data-n="'+x.n+'" aria-label="Questão '+x.n+': '+state+'" title="'+state+'" onclick="examNavigate(this.dataset.token,Number(this.dataset.n))">'+String(x.n).padStart(2,'0')+'</button>'}).join('')+'</div></div>').join('');
 const attr=' data-token="'+esc(token)+'" data-n="'+q.n+'"';
 return heading('Simulado online',splitLabel(e.kind)+(e.general?' · Geral':'')+' · '+fmt(e.date))+'<div class="card"><div class="line between"><strong>'+saved+'/'+list.length+' respondidas ou marcadas em branco</strong><button onclick="go(\'Simulados\')">Salvar e sair</button></div><progress value="'+saved+'" max="'+list.length+'"></progress><p><small>As marcações são salvas automaticamente. O gabarito, as explicações e o resultado só aparecem depois de finalizar.</small></p>'+nav+'<small>Marcada: respondida · tracejada: em branco · destaque amarelo: chute.</small></div><div id="quiz-active" class="card" tabindex="-1">'+subjectChip(topic(q.topic)?.subject)+'<small> · Questão '+q.n+' de '+list.length+'</small><h2 class="exam-stem">'+esc(q.stem)+'</h2>'+q.options.map((o,i)=>{const l=String.fromCharCode(65+i),active=(legacy?.choice||r.choice)===l;return '<button class="exam-option '+(active?'exam-selected':'')+'" '+attr+' data-choice="'+l+'" '+(legacy?'disabled':'onclick="examSelect(this.dataset.token,Number(this.dataset.n),this.dataset.choice)"')+' aria-pressed="'+active+'">'+l+' · '+esc(o)+'</button>'}).join('')+(legacy?'<p><small>Resposta registrada no modelo antigo. Ela será preservada.</small></p>':'<label><input type="checkbox" '+attr+' '+(r.guess?'checked':'')+' '+(!r.choice?'disabled':'')+' onchange="examGuess(this.dataset.token,Number(this.dataset.n),this.checked)"> Chutei</label><button '+attr+' onclick="examBlank(this.dataset.token,Number(this.dataset.n))">'+(r.blank?'Em branco (marcada)':'Deixar em branco')+'</button>')+'<div class="line exam-actions"><button data-token="'+esc(token)+'" data-n="'+(q.n-1)+'" '+(q.n===1?'disabled':'')+' onclick="examNavigate(this.dataset.token,Number(this.dataset.n))">Anterior</button><button class="primary" data-token="'+esc(token)+'" data-n="'+(q.n+1)+'" '+(q.n===list.length?'disabled':'')+' onclick="examNavigate(this.dataset.token,Number(this.dataset.n))">Próxima</button><button data-token="'+esc(token)+'" onclick="examFinish(this.dataset.token)">Finalizar simulado</button></div></div>'
}
function top5ExamResults(token,list,latest){
 const weak=list.filter(q=>{const a=latest.get(q.id);return a&&(!a.ok||a.guess)}),correct=list.filter(q=>latest.get(q.id)?.ok).length,safe=list.filter(q=>{const a=latest.get(q.id);return a?.ok&&!a.guess}).length,blank=list.filter(q=>latest.get(q.id)?.blank).length,wrong=list.length-correct-blank,guesses=list.filter(q=>latest.get(q.id)?.guess).length,classified=weak.filter(q=>examReasons[latest.get(q.id)?.errorKind]).length,firstUnclassified=weak.find(q=>!examReasons[latest.get(q.id)?.errorKind]);const e=s.baseSimulations[token];
 const groups=e.kind==='full'?top5Rules.map(([g,label])=>[g,label]):e.kind==='pl'?[['pt','Português'],['leg','Legislação']]:[['esp','Conhecimentos Específicos']];
 const stats=groups.map(([key,label])=>{const qs=list.filter(q=>splitGroup(q.topic)===key),a=qs.filter(q=>latest.get(q.id)?.ok).length,b=qs.filter(q=>{const x=latest.get(q.id);return x?.ok&&!x.guess}).length;return '<div class="item"><strong>'+label+' · '+a+'/'+qs.length+' · '+pct(a,qs.length)+'</strong><progress max="'+(qs.length||1)+'" value="'+a+'"></progress><small>'+b+' acertos seguros</small></div>'}).join('');
 const diagnose=Object.entries(examReasons).map(([code,r])=>{const qs=weak.filter(q=>latest.get(q.id)?.errorKind===code);if(!qs.length)return '';const topics=[...new Set(qs.map(q=>groupTitle(questionGroup({...q,id:q.originalId||q.id}))))];return '<div class="item"><strong>'+esc(r.label)+' · '+qs.length+'</strong><p>'+esc(r.action)+'</p><small>'+esc(topics.join(' · '))+'</small></div>'}).join('');
 return (e.kind==='full'?top5ScorePanel(list,latest):'')+heading('Resultado do simulado',splitLabel(e.kind)+(e.general?' · Geral':'')+' · '+fmt(e.date))+'<div class="card"><div class="metric">'+correct+'/'+list.length+' · '+pct(correct,list.length)+'</div><p>'+safe+' acertos seguros · '+wrong+' erros · '+blank+' em branco · '+guesses+' chutes (certos ou errados)</p>'+stats+'<div class="line"><button onclick="go(\'Simulados\')">Voltar aos simulados</button><button onclick="examFlashcards(\'Todos\')">Questões dos erros e chutes</button></div></div><div class="card"><h2>Diagnóstico e plano de recuperação</h2><p>'+classified+'/'+weak.length+' erros ou chutes classificados. Escolha o motivo em cada questão para direcionar a revisão.</p>'+ (diagnose||'<small>'+(!weak.length?'Nenhum erro ou chute nesta prova.':'Classifique os erros abaixo para montar o plano.')+'</small>')+'</div><div class="card"><h2>Correção das questões</h2>'+list.map(q=>{const a=latest.get(q.id),reason=examReasons[a.errorKind],problem=!a.ok||a.guess,summary=a.blank?'Em branco':a.ok?(a.guess?'Acerto por chute':'Acerto seguro'):'Erro'+(a.guess?' por chute':'');return '<details class="exam-correction" '+(q.id===firstUnclassified?.id?'open':'')+'><summary>Questão '+q.n+' · <strong class="'+(a.ok&&!a.guess?'exam-ok':'exam-warn')+'">'+summary+'</strong> · '+esc(a.choice||'—')+' → '+esc(q.key)+(reason?' · '+esc(reason.label):'')+'</summary><p><strong>'+esc(revisionGroupTitle(revisionGroup({...q,id:q.originalId||q.id})))+'</strong></p><p>'+esc(q.stem)+'</p>'+q.options.map((o,i)=>{const letter=String.fromCharCode(65+i);return '<p class="'+(letter===q.key?'exam-ok':letter===a.choice?'exam-warn':'')+'">'+letter+' · '+esc(o)+'</p>'}).join('')+feedbackLesson(q)+(problem?'<label>Motivo do erro / chute<select data-token="'+esc(token)+'" data-n="'+q.n+'" onchange="examClassify(this.dataset.token,Number(this.dataset.n),this.value)"><option value="">Classificar depois</option>'+Object.entries(examReasons).map(([code,r])=>'<option value="'+code+'" '+(a.errorKind===code?'selected':'')+'>'+esc(r.label)+'</option>').join('')+'</select></label>'+(reason?'<p>'+esc(reason.action)+'</p><div class="line">'+examRemedy(q,a.errorKind)+'</div>':''):'')+'</details>'}).join('')+'</div>'
}
function top5Replan(silent=false){
 if(!top5Active())return top5OldReplan(silent);
 refreshBacklog();const start=today(),queue=baseUnits().filter(u=>!splitCovered(u)).sort((a,b)=>baseRank(a)-baseRank(b));
 // Preserve historical plan and any current in-progress block or answer draft.
 const out=s.plan.filter(p=>p.done||p.date<=start),used=new Set(out.filter(p=>p.date===start&&!p.review&&!p.done).map(p=>baseKey(p.topic,p.legSection)));
 for(let i=queue.length-1;i>=0;i--)if(used.has(baseKey(queue[i].topic,queue[i].legSection)))queue.splice(i,1);
 const assigned=new Set(out.filter(p=>p.review&&p.date>=start&&!p.done).map(p=>p.review)),rev=s.reviews.filter(r=>!r.done).sort((a,b)=>a.due.localeCompare(b.due));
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
   const secondary=['leg','pt','rlm'][((new Date(d+'T12:00:00').getDay()+6)%7)%3];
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
