'use strict';
const topics=[
['Conjuntos numéricos','Lógica, conjuntos, inteiros, divisibilidade, racionais, irracionais e reais.'],
['Propriedades das funções','Igualdade, domínio, imagem, injetividade, sobrejetividade e bijetividade.'],
['Operações com funções','Composição, inversa, monotonia, paridade, zeros e sinal.'],
['Funções algébricas','Constantes, lineares, afins, quadráticas, modulares e polinomiais.'],
['Exponenciais e logaritmos','Propriedades, gráficos, equações, desigualdades e inequações.'],
['Revisão da semana 1','Números, funções e equações.'],
['Geometria plana I','Ângulos, triângulos, semelhança, Tales e Pitágoras.'],
['Geometria plana II','Polígonos, circunferências, áreas e perímetros.'],
['Geometria espacial','Prismas, pirâmides, cilindros, cones, esferas, áreas e volumes.'],
['Geometria analítica','Distâncias, ponto médio, retas e circunferências.'],
['Trigonometria','Triângulo retângulo, seno, cosseno e tangente.'],
['Revisão da semana 2','Geometria plana, espacial, analítica e trigonometria.'],
['Sequências numéricas','Fibonacci, progressões aritméticas e geométricas.'],
['Matrizes e determinantes','Operações, matriz inversa, propriedades e determinantes.'],
['Sistemas lineares','Escalonamento, regra de Cramer e classificação.'],
['Análise combinatória','Princípios de contagem, permutações, arranjos e combinações.'],
['Binômio de Newton e complexos','Expansão binomial, operações e formas dos complexos.'],
['Revisão da semana 3','Sequências, álgebra e análise combinatória.'],
['Estatística I','Média, moda, mediana, variância e desvio padrão.'],
['Estatística II','Distribuição de frequência, gráficos e tabelas.'],
['Probabilidade','Espaço amostral, eventos, condicional e independência.'],
['Matemática financeira I','Proporção, porcentagem, juros e taxas, juro exato e comercial.'],
['Matemática financeira II','Capitalização, descontos, taxas efetivas e equivalência de capitais.'],
['Revisão da semana 4','Estatística, probabilidade e matemática financeira.'],
['Cálculo diferencial','Limites, continuidade, derivadas e extremos.'],
['Cálculo integral','Primitivas, integrais, teorema fundamental e aplicações.'],
['História da Matemática','Civilizações, desenvolvimento de conceitos e matemáticos.'],
['Educação Matemática','Avaliação, instrumentos, metodologia e recursos didáticos.'],
['Revisão geral','Conteúdos de todo o cronograma.'],
['Simulado final','Questões variadas dos conhecimentos específicos.']
];
const titles=['Números, funções e equações','Geometria e trigonometria','Álgebra, sequências e combinatória','Estatística, probabilidade e matemática financeira','Cálculo, educação matemática e revisão'];
const weekday=['Segunda','Terça','Quarta','Quinta','Sexta','Sábado'], bank={...window.BANK_A,...window.BANK_B,...window.BANK_C}, bankV2={...window.BANK_V2_A,...window.BANK_V2_B,...window.BANK_V2_C};
const theoryV2={...window.THEORY_V2_A,...window.THEORY_V2_B,...window.THEORY_V3_PILOT,...window.THEORY_V3_A,...window.THEORY_V3_B,...window.THEORY_V3_C,...window.THEORY_V3};
const realBank={...window.REAL_BANK_A,...window.REAL_BANK_B,...window.REAL_BANK_C};
const realById=new Map(Object.values(realBank).flat().map(q=>[q.id,q]));
const calculusBank=window.CALCULUS_EASY||{};
const isCalculusDay=day=>day===25||day===26;
const currentVersion=day=>isCalculusDay(day)?4:3;
const realCount=Object.entries(realBank).filter(([day])=>!isCalculusDay(+day)).reduce((n,[,list])=>n+list.length,0);
const practiceCount=Object.values(calculusBank).reduce((n,list)=>n+list.length,0);
const realAvailable=day=>realBank[day]||[];
function isComplete(day,d){return (!!d?.submitted&&(d.bankVersion!==3||d.realIds?.length===20))||historicalComplete(d);}
function realProgress(day,d){return Math.max(d?.bankVersion===3?countAnswers(d):0,...(d?.archive||[]).filter(a=>a.bankVersion===3).map(countAnswers));}
function legacyProgress(d){return Math.max(d&&d.bankVersion!==3&&d.bankVersion!==4?countAnswers(d):0,...(d?.archive||[]).filter(a=>a.bankVersion!==3&&a.bankVersion!==4).map(countAnswers));}
function practiceProgress(d){return Math.max(d?.bankVersion===4?countAnswers(d):0,...(d?.archive||[]).filter(a=>a.bankVersion===4).map(countAnswers));}
function historicalComplete(d){return (d?.archive||[]).some(a=>a.submitted&&(a.bankVersion!==3||a.realIds?.length===20));}
const phases=[{name:'Revisão teórica',mins:45},{name:'Resolução de questões',mins:105},{name:'Correção e registro de erros',mins:30}];
const TOTAL=10800, key='matematica-5-semanas-v1', $=s=>document.querySelector(s), esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mathEsc=s=>esc(window.formatStudyMath?window.formatStudyMath(s):s);
let state={days:{},theme:'light',notification:false}, active=1, qIndex=0, selectedWeek=0, toastId,audioCtx;
try{const old=JSON.parse(localStorage.getItem(key));if(old&&typeof old.days==='object')state={...state,...old}}catch(e){}
function save(){try{localStorage.setItem(key,JSON.stringify(state))}catch(e){toast('Não foi possível salvar o progresso neste navegador.');}window.dispatchEvent(new Event('study-progress-changed'));}
function dayData(day=active){return state.days[day]||(state.days[day]={answers:{},submitted:false,timer:{elapsed:0,start:null,notified:-1}})}
function questions(){
  const d=dayData();
  if(!d.bankVersion) d.bankVersion=(countAnswers(d)||d.submitted)?1:currentVersion(active);
  if(d.bankVersion!==currentVersion(active)&&!countAnswers(d)&&!d.submitted){d.bankVersion=currentVersion(active);}
  if(d.bankVersion===4)return calculusBank[active]||[];
  if(d.bankVersion===3){
    if(!d.realIds||(!countAnswers(d)&&!d.submitted))d.realIds=realAvailable(active).map(q=>q.id);
    return d.realIds.map(id=>realById.get(id)||{id,q:'Esta questão foi retirada do catálogo. Consulte o histórico e recarregue a lista somente se desejar.',options:['Indisponível'],answer:-1,solution:'Questão retirada.'});
  }
  return (d.bankVersion===1?bank:bankV2)[active]||[];
}
function appendRealQuestions(){
 const d=dayData(),ids=new Set(d.realIds||[]),newIds=realAvailable(active).filter(q=>!ids.has(q.id)).map(q=>q.id);
 if(!newIds.length||d.bankVersion!==3)return;
 d.realIds=[...ids,...newIds].slice(0,20);
 d.submitted=false;qIndex=Math.max(0,questions().findIndex((_,i)=>d.answers[i]===undefined));save();renderQuiz();
}
function archiveList(d){
 if(!countAnswers(d)&&!d.submitted)return;
 (d.archive ||= []).push({bankVersion:d.bankVersion,answers:{...d.answers},submitted:d.submitted,realIds:d.realIds?.slice(),archivedAt:Date.now()});
}
function migrateCalculus(d,day){
 if(!isCalculusDay(day)||d.calcMigrated)return;
 if(!d.bankVersion)d.bankVersion=(countAnswers(d)||d.submitted)?1:4;
 if(d.bankVersion!==4){
  if(d.bankVersion===3&&!d.realIds)d.realIds=realAvailable(day).map(q=>q.id);
  archiveList(d);d.answers={};d.submitted=false;d.bankVersion=4;delete d.realIds;
 }
 d.calcMigrated=true;
}
function useRealList(){
 const d=dayData();archiveList(d);
 d.answers={};d.submitted=false;d.bankVersion=currentVersion(active);d.realIds=d.bankVersion===3?realAvailable(active).map(q=>q.id):undefined;
 qIndex=0;save();renderQuiz();
}
function safeURL(s){try{const u=new URL(s);return u.protocol==='https:'?esc(u.href):'';}catch{return '';}}
function sourceHTML(q,showKey=false){
 if(!q.source)return '';
 const u=safeURL(q.source),k=showKey?safeURL(q.keySource):'';
 return '<div class="source-card"><div class="source-info"><strong>'+esc([q.board,q.year,q.city].filter(Boolean).join(' · '))+'</strong><span>'+esc(q.role||'Professor de Matemática')+' · Questão '+esc(q.number)+'</span>'+(q.exam?'<span>'+esc(q.exam)+'</span>':'')+(q.reproduction?'<small>'+esc(q.reproduction)+'</small>':'')+(q.instruction?'<small>'+esc(q.instruction)+'</small>':'')+'</div>'+
 (u?'<a class="secondary source-link" href="'+u+'" target="_blank" rel="noopener noreferrer">'+(q.source.includes('questoes.grancursosonline.com.br')?'Abrir questão em repositório externo':'Abrir caderno original')+' ↗</a>':'')+
 (safeURL(q.contextSource)?'<a class="source-key" href="'+safeURL(q.contextSource)+'" target="_blank" rel="noopener noreferrer">Abrir texto de referência ↗</a>':'')+
 (k?'<a class="source-key" href="'+k+'" target="_blank" rel="noopener noreferrer">Consultar gabarito oficial ↗</a>':'')+'</div>';
}
function solutionHTML(s){
 const parts=String(s||'').split(/(\\\[[\s\S]*?\\\]|\$\$[\s\S]*?\$\$)/g);
 return parts.map((part,i)=>i%2?'<div class="math-block">'+mathEsc(part)+'</div>':part.split(/\n+/).filter(t=>t.trim()).map(t=>'<p>'+mathEsc(t)+'</p>').join('')).join('');
}
let mathQueue=Promise.resolve();
function math(node){if(window.MathJax?.startup?.promise){mathQueue=mathQueue.catch(()=>{}).then(()=>MathJax.startup.promise).then(()=>{if(node.isConnected&&!node.closest('[hidden]'))return MathJax.typesetPromise([node])}).catch(console.error)}}
function clearMath(node){if(window.MathJax?.typesetClear)window.MathJax.typesetClear([node])}
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastId);toastId=setTimeout(()=>el.classList.remove('show'),8000)}
function applyTheme(){document.documentElement.dataset.theme=state.theme;$('#theme').textContent=state.theme==='dark'?'☀':'☾'}
$('#theme').onclick=()=>{state.theme=state.theme==='dark'?'light':'dark';save();applyTheme()};applyTheme();
function countAnswers(d){return Object.keys(d?.answers||{}).length}
function renderDashboard(){let done=0,answered=0,historical=0,practice=0;for(let d=1;d<=30;d++){const s=state.days[d];if(isComplete(d,s))done++;answered+=realProgress(d,s);historical+=legacyProgress(s);practice+=practiceProgress(s)}const pct=Math.round(done/30*100);$('#percent').textContent=pct+'%';$('#ring').style.setProperty('--progress',pct*3.6+'deg');$('#completed').textContent=done+' de 30 dias';$('#solved').textContent=answered+' respostas a questões reais'+(practice?' · '+practice+' em Cálculo':'')+(historical?' · '+historical+' no treino anterior':'');$('#catalogCount').textContent=(realCount+practiceCount)+' questões · '+realCount+' reais + '+practiceCount+' autorais';$('#catalogNote').hidden=realCount===560;$('#continue').textContent=done===30?'Revisar cronograma →':done||answered||historical||practice?'Continuar estudos →':'Iniciar estudos →';
$('#weekTabs').innerHTML=['Todas',...titles.map((_,i)=>'Semana '+(i+1))].map((t,i)=>'<button class="week-tab '+(selectedWeek===i?'active':'')+'" data-week="'+i+'" aria-pressed="'+(selectedWeek===i)+'">'+esc(t)+'</button>').join('');
$('#weeks').innerHTML=titles.map((title,w)=>{if(selectedWeek&&selectedWeek!==w+1)return '';const completed=Array.from({length:6},(_,i)=>isComplete(w*6+i+1,state.days[w*6+i+1])).filter(Boolean).length;return '<section class="week-group"><div class="week-title"><h3>Semana '+(w+1)+' · '+esc(title)+'</h3><small>'+completed+'/6 dias</small></div><div class="days">'+topics.slice(w*6,w*6+6).map((t,i)=>{const d=w*6+i+1,s=state.days[d],n=countAnswers(s),kind=isComplete(d,s)?'done':i===5?'review':'study';return '<button class="day" data-day="'+d+'" data-kind="'+kind+'"><div class="day-meta"><span>Dia '+d+' · '+weekday[i]+'</span></div><h4>'+esc(t[0])+'</h4><p>'+esc(t[1])+'</p><div class="action"><span>'+(s?.submitted?'Rever respostas':n?'Continuar':'Estudar')+'</span><span>→</span></div></button>'}).join('')+'</div><div class="rest">Domingo · descanso ou recuperação de pendências</div></section>'}).join('')}
$('#weekTabs').onclick=e=>{const btn=e.target.closest('[data-week]');if(btn){selectedWeek=+btn.dataset.week;renderDashboard()}};
$('#weeks').onclick=e=>{const btn=e.target.closest('[data-day]');if(btn)openDay(+btn.dataset.day)};
$('#continue').onclick=()=>{const n=Array.from({length:30},(_,i)=>i+1).find(d=>!isComplete(d,state.days[d])&&realAvailable(d).length)||Array.from({length:30},(_,i)=>i+1).find(d=>!isComplete(d,state.days[d]))||30;openDay(n)};
function openDay(day){active=day;const d=dayData();migrateCalculus(d,day);qIndex=d.submitted?0:Math.max(0,questions().findIndex((_,i)=>d.answers[i]===undefined));$('#dashboard').hidden=true;$('#session').hidden=false;$('#dayLabel').textContent='Semana '+Math.ceil(day/6)+' · Dia '+day;$('#topic').textContent=topics[day-1][0];$('#description').textContent=topics[day-1][1];showStudyTab(d.submitted||countAnswers(d)||elapsed(d.timer)>=2700?'quiz':'theory',false);tick();save();window.scrollTo({top:0,behavior:'instant'})}
function renderTheory(){
  const node=$('#theoryContent'), material=theoryV2[active]||window.THEORY?.[active];
  clearMath(node);
  $('#theoryTitle').textContent=topics[active-1][0];
  if(!material||!Array.isArray(material.sections)){node.innerHTML='<p class="note">Material de revisão indisponível. Recarregue a página para tentar novamente.</p>';return}
  const paragraphs=solutionHTML;
  node.innerHTML='<div class="theory-intro">'+paragraphs(material.intro)+'</div><nav class="theory-index" aria-label="Índice da revisão"><h3>Nesta revisão</h3><ul>'+material.sections.map((section,i)=>'<li><button type="button" data-section="'+i+'">'+mathEsc(section.title)+'</button></li>').join('')+'</ul></nav>'+
    material.sections.map((section,i)=>'<section class="theory-section" id="theory-section-'+i+'"><h3>'+mathEsc(section.title)+'</h3>'+paragraphs(section.text)+'</section>').join('')+(material.tip?'<aside class="theory-tip"><h3>Atenção na prova</h3>'+paragraphs(material.tip)+'</aside>':'');
  const refs=material.references||window.STUDY_BIBLIOGRAPHY?.days?.[active]||[];
  if(refs.length){
    const items=refs.map(id=>window.STUDY_BIBLIOGRAPHY?.sources?.[id]).filter(Boolean);
    if(items.length)node.insertAdjacentHTML('beforeend','<section class="theory-section theory-refs"><h3>Referências e leituras</h3><ul>'+items.map(r=>'<li><a href="'+safeURL(r.url)+'" target="_blank" rel="noopener noreferrer">'+esc(r.referencia)+'</a><small>'+esc(r.consulta||'')+'</small></li>').join('')+'</ul></section>');
  }
  math(node);
}
function showStudyTab(tab,scroll=false){
  const theory=tab==='theory';
  $('#theoryPanel').hidden=!theory;
  $('#quiz').hidden=theory;
  for(const [el,on] of [[$('#theoryTab'),theory],[$('#quizTab'),!theory]]){el.classList.toggle('active',on);el.setAttribute('aria-pressed',String(on))}
  $('#quizTab .tab-meta').textContent=questions().length+'/'+(dayData().bankVersion===4?10:20);if(theory)renderTheory();else renderQuiz();
  if(scroll)$('#studyContent').scrollIntoView({behavior:'smooth',block:'start'});
}
$('#theoryTab').onclick=()=>showStudyTab('theory');
$('#quizTab').onclick=()=>showStudyTab('quiz');
$('#toQuestions').onclick=()=>showStudyTab('quiz',true);
$('#theoryContent').onclick=e=>{const btn=e.target.closest('[data-section]');if(btn){const section=document.getElementById('theory-section-'+btn.dataset.section);section?.scrollIntoView({behavior:'smooth',block:'start'})}};
$('#back').onclick=()=>{$('#session').hidden=true;$('#dashboard').hidden=false;renderDashboard();window.scrollTo({top:0,behavior:'instant'})};
function elapsed(t){return Math.min(TOTAL,Math.max(0,t.elapsed+(t.start===null?0:(Date.now()-t.start)/1000)))}
function stage(e){return e>=TOTAL?3:e>=9000?2:e>=2700?1:0}
function fmt(s){s=Math.ceil(s);return [Math.floor(s/3600),Math.floor(s%3600/60),s%60].map(x=>String(x).padStart(2,'0')).join(':')}
function beep(){try{if(!audioCtx||audioCtx.state!=='running')return;const oscillator=audioCtx.createOscillator(),g=audioCtx.createGain();oscillator.type='sine';oscillator.frequency.value=740;g.gain.setValueAtTime(.13,audioCtx.currentTime);g.gain.exponentialRampToValueAtTime(.001,audioCtx.currentTime+.5);oscillator.connect(g).connect(audioCtx.destination);oscillator.start();oscillator.stop(audioCtx.currentTime+.55)}catch(e){}}
function alertStage(day,s){const msg='Dia '+day+' · '+(s===3?'Sessão de 3 horas concluída!':'Início: '+phases[s].name+' ('+phases[s].mins+' min).');toast(msg);beep();if(state.notification&&window.Notification?.permission==='granted'){try{new Notification('Matemática em 5 semanas',{body:msg})}catch(e){}}}
function tick(){for(const [day,d] of Object.entries(state.days)){const t=d.timer;if(!t||t.start===null)continue;const e=elapsed(t),s=stage(e);if(s>t.notified){t.notified=s;alertStage(day,s);save()}if(e>=TOTAL){t.elapsed=TOTAL;t.start=null;save()}}
if($('#session').hidden)return;const t=dayData().timer,e=elapsed(t),s=stage(e);$('#clock').textContent=fmt(TOTAL-e);$('#timerBar').style.width=e/TOTAL*100+'%';$('#timerStatus').textContent=e>=TOTAL?'Concluída':t.start!==null?'Em andamento':e?'Pausada':'Pronta';$('#stageMessage').textContent=e>=TOTAL?'Parabéns! Sua sessão terminou.':t.start===null&&!e?'Inicie o cronômetro quando estiver pronto.':(t.start===null?'Pausada · ':'Etapa atual · ')+phases[s].name+' · '+fmt([2700,9000,TOTAL][s]-e)+' restantes';$('#startPause').textContent=e>=TOTAL?'Nova sessão':t.start!==null?'Pausar':e?'Retomar':'Iniciar';$('#phases').innerHTML=phases.map((p,i)=>'<div class="phase '+(i===s?'active':i<s?'done':'')+'"><span>'+(['','✓ '][Number(i<s)])+esc(p.name)+'</span><span>'+p.mins+' min</span></div>').join('')}
function unlockAudio(){try{const AC=window.AudioContext||window.webkitAudioContext;if(AC){audioCtx ||= new AC();audioCtx.resume().catch(()=>{})}}catch(e){}}
$('#startPause').onclick=()=>{unlockAudio();let t=dayData().timer;if(elapsed(t)>=TOTAL){t=dayData().timer={elapsed:0,start:null,notified:-1}}if(t.start!==null){t.elapsed=elapsed(t);t.start=null}else{for(const other of Object.values(state.days)){if(other.timer!==t&&other.timer?.start!==null){other.timer.elapsed=elapsed(other.timer);other.timer.start=null}}t.start=Date.now();t.notified=stage(t.elapsed);alertStage(active,t.notified)}save();tick()};
$('#resetTimer').onclick=()=>{if(confirm('Reiniciar somente o cronômetro desta sessão? As respostas serão mantidas.')){dayData().timer={elapsed:0,start:null,notified:-1};save();tick()}};
$('#notifications').onclick=async()=>{unlockAudio();if(!window.Notification){toast('Alertas do sistema não disponíveis neste navegador. Os avisos na página continuam funcionando.');return}try{const status=await Notification.requestPermission();state.notification=status==='granted';save();toast(state.notification?'Alertas do sistema ativados.':'Permissão não concedida. Alertas na página permanecem ativos.')}catch(e){toast('Alertas do sistema indisponíveis.')}};
setInterval(tick,500);document.addEventListener('visibilitychange',tick);
const letters='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
function answerLabel(q,i){return q.optionLabels?.[i]||letters[i]||'—';}
function renderQuiz(){const d=dayData(),qs=questions(),n=countAnswers(d);qIndex=Math.max(0,Math.min(qIndex,qs.length-1));$('#quizTab .tab-meta').textContent=qs.length+'/'+(d.bankVersion===4?10:20);$('#quizBadge').textContent=d.bankVersion===4?'CÁLCULO · EXERCÍCIOS AUTORAIS':d.bankVersion===3?(isCalculusDay(active)?'HISTÓRICO · QUESTÕES REAIS':'QUESTÕES REAIS · '+(d.submitted?'CORRIGIDAS':'LISTA DO DIA')):'HISTÓRICO · TREINO AUTORAL';$('#legacyList').hidden=d.bankVersion===currentVersion(active);$('#legacyList p').textContent=isCalculusDay(active)?'Esta lista anterior foi preservada no histórico. A nova lista de Cálculo contém 10 exercícios autorais introdutórios.':'Seu treino autoral anterior foi preservado. Você pode iniciar a lista de questões reais sem apagar seu histórico.';$('#switchList').textContent=isCalculusDay(active)?'Iniciar nova lista de Cálculo':'Iniciar questões reais';$('#partialList').hidden=d.bankVersion!==3||isCalculusDay(active)||qs.length===20;$('#partialList').textContent=qs.length?qs.length+' de 20 questões verificadas. A lista está parcial enquanto novas questões reais são validadas.':'Nenhuma questão real validada neste dia ainda. A revisão teórica e o cronômetro continuam disponíveis.';$('#appendReal').hidden=isCalculusDay(active)||d.bankVersion!==3||!realAvailable(active).some(q=>!d.realIds.includes(q.id))||qs.length>=20;$('#restoreArchive').hidden=!d.archive?.length;$('#archiveChoice').hidden=!d.archive?.length;$('#archiveChoice').innerHTML=(d.archive||[]).map((a,i)=>'<option value="'+i+'"'+(i===d.archive.length-1?' selected':'')+'>'+(a.bankVersion===4?'Cálculo introdutório':a.bankVersion===3?'Questões reais':'Treino anterior')+' · '+countAnswers(a)+' respostas · '+new Date(a.archivedAt).toLocaleDateString('pt-BR')+'</option>').join('');$('#quizTitle').textContent=d.submitted?'Revisão das respostas':'Questões';$('#answerCount').textContent=n+'/'+qs.length;$('#answerBar').style.width=(qs.length?n/qs.length*100:0)+'%';$('#questionNav').innerHTML=qs.map((q,i)=>{let classes=d.submitted?d.answers[i]===q.answer?'correct':'incorrect':d.answers[i]!==undefined?'answered':'';return '<button type="button" class="qnum '+classes+' '+(i===qIndex?'current':'')+'" data-q="'+i+'" aria-label="Questão '+(i+1)+'" '+(i===qIndex?'aria-current="step"':'')+'>'+(i+1)+'</button>'}).join('');$('#prevQ').disabled=!qs.length||qIndex===0;$('#nextQ').disabled=!qs.length||qIndex>=qs.length-1;$('#finish').hidden=d.submitted;$('#finish').disabled=!qs.length||n!==qs.length;$('#finishHint').textContent=d.submitted?'Gabarito e resoluções disponíveis abaixo.':!qs.length?'Aguardando questões reais.':n===qs.length?'Todas as disponíveis respondidas. Finalize para conferir.':'Responda todas as questões para liberar o gabarito.';
renderQuestion();renderResults()}
function renderQuestion(){const node=$('#question'),d=dayData(),q=questions()[qIndex];clearMath(node);if(!q){node.textContent='Ainda não há questões verificadas para esta lista.';return}node.innerHTML='<div class="question-no">Questão '+(qIndex+1)+' de '+questions().length+'</div><div class="question-text">'+mathEsc(q.q)+'</div>'+sourceHTML(q,d.submitted)+'<div class="options">'+q.options.map((opt,i)=>{const checked=d.answers[qIndex]===i;const classes=d.submitted?i===q.answer?'correct':checked?'incorrect':'':checked?'selected':'';return '<label class="option '+classes+'"><input type="radio" name="choice" value="'+i+'" '+(checked?'checked':'')+' '+(d.submitted?'disabled':'')+'><span class="letter">'+answerLabel(q,i)+'.</span><span class="option-text">'+mathEsc(opt)+'</span></label>'}).join('')+'</div>'+(d.submitted?'<div class="solution"><h3>'+ (d.answers[qIndex]===q.answer?'✓ Resposta correta':'Gabarito: '+answerLabel(q,q.answer))+'</h3>'+solutionHTML(q.solution)+'</div>':'');math(node)}
function renderResults(){const node=$('#results'),d=dayData(),qs=questions();clearMath(node);node.hidden=!d.submitted;if(!d.submitted){node.innerHTML='';return}const correct=qs.filter((q,i)=>q.answer===d.answers[i]).length;node.innerHTML='<div class="score"><div><span>Desempenho</span><br><strong>'+correct+' / '+qs.length+'</strong><p style="margin:0">questões corretas</p></div><strong>'+(qs.length?Math.round(correct/qs.length*100):0)+'%</strong></div><h2>Gabarito</h2><div class="key-grid">'+qs.map((q,i)=>'<button class="key-item" data-q="'+i+'">'+(i+1)+' · '+answerLabel(q,q.answer)+'</button>').join('')+'</div><h2>Resoluções comentadas</h2>'+qs.map((q,i)=>'<details><summary>Questão '+(i+1)+' · '+(d.answers[i]===q.answer?'Acertou':'Errou')+' · '+answerLabel(q,q.answer)+'</summary><p>'+mathEsc(q.q)+'</p>'+sourceHTML(q,true)+'<p><strong>Resposta:</strong> '+mathEsc(q.options[q.answer])+'</p>'+solutionHTML(q.solution)+'</details>').join('')+'<button id="retry" class="secondary" style="margin-top:16px">Refazer lista</button>';math(node);$('#retry').onclick=()=>{if(confirm('Refazer a lista? A tentativa atual será guardada no histórico.')){if(d.bankVersion!==3){useRealList();}else{archiveList(d);d.answers={};d.submitted=false;d.realIds=realAvailable(active).map(q=>q.id);qIndex=0;save();renderQuiz();}$('#quiz').scrollIntoView({behavior:'smooth'})}}}
$('#question').onchange=e=>{if(e.target.name==='choice'&&!dayData().submitted){dayData().answers[qIndex]=+e.target.value;save();const n=countAnswers(dayData());$('#answerCount').textContent=n+'/'+questions().length;$('#answerBar').style.width=n/questions().length*100+'%';$('#questionNav').querySelector('[data-q="'+qIndex+'"]').classList.add('answered');document.querySelectorAll('.option').forEach((opt,i)=>opt.classList.toggle('selected',i===+e.target.value));$('#finish').disabled=!questions().length||n!==questions().length;$('#finishHint').textContent=n===questions().length?'Todas respondidas. Finalize para conferir.':'Responda todas as questões para liberar o gabarito.'}};
function gotoQuestion(i){qIndex=i;renderQuiz();$('#question').scrollIntoView({behavior:'smooth',block:'nearest'})}
$('#questionNav').onclick=e=>{const b=e.target.closest('[data-q]');if(b)gotoQuestion(+b.dataset.q)};$('#results').addEventListener('click',e=>{const b=e.target.closest('[data-q]');if(b)gotoQuestion(+b.dataset.q)});
$('#prevQ').onclick=()=>gotoQuestion(qIndex-1);$('#nextQ').onclick=()=>gotoQuestion(qIndex+1);
$('#finish').onclick=()=>{const d=dayData();if(!questions().length||countAnswers(d)!==questions().length)return;d.submitted=true;save();renderQuiz();$('#results').scrollIntoView({behavior:'smooth'})};
$('#switchList').onclick=()=>{if(dayData().bankVersion===currentVersion(active))return;if(confirm('Iniciar a lista atual? A lista anterior será arquivada, sem perder as respostas.'))useRealList();};
$('#appendReal').onclick=appendRealQuestions;
$('#restoreArchive').onclick=()=>{const d=dayData();if(!d.archive?.length)return;if(!confirm('Rever a última lista arquivada? A sessão atual também será preservada no histórico.'))return;const index=Number($('#archiveChoice').value);const previous=d.archive.splice(Number.isInteger(index)&&index>=0&&index<d.archive.length?index:d.archive.length-1,1)[0];archiveList(d);d.answers=previous.answers;d.bankVersion=previous.bankVersion;d.submitted=previous.submitted;d.realIds=previous.realIds;qIndex=0;save();renderQuiz();};
renderDashboard();

// Read-only, minimal summary for explicitly authorized sharing. No answer choices are exported.
window.studyProgressSnapshot=()=>Array.from({length:30},(_,i)=>{
 const day=i+1,d=state.days[day],cap=isCalculusDay(day)?10:20;
 const attempts=[...(d?.archive||[]),...(d?[d]:[])];
 const current=attempts.filter(a=>a.bankVersion===currentVersion(day));
 let answered=0,graded=0,correct=0;
 for(const a of current){
  const qs=a.bankVersion===4?calculusBank[day]||[]:(a.realIds||[]).map(id=>realById.get(id));
  const valid=qs.map((q,k)=>q&&Number.isInteger(q.answer)&&q.answer>=0&&Number.isInteger(a.answers?.[k])?k:-1).filter(k=>k>=0);
  answered=Math.max(answered,valid.length);
  if(a.submitted&&valid.length>=graded){graded=valid.length;correct=valid.filter(k=>a.answers[k]===qs[k].answer).length;}
 }
 return {day,answered:Math.min(cap,answered),graded:Math.min(cap,graded),correct:Math.min(cap,correct),complete:current.some(a=>a.submitted&&(a.bankVersion===4||a.realIds?.length===20)),seconds:d?.timer?Math.max(0,Math.min(TOTAL,Math.round(elapsed(d.timer)))):0};
});

