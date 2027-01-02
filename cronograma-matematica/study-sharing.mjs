import {firebaseConfig} from './study-sharing-config.mjs';
import {cleanDays,mergeDays,totals,percent,encodeDays,decodeDays} from './study-progress-core.mjs';

const dashboard=document.querySelector('#dashboard');
if(firebaseConfig?.apiKey && firebaseConfig?.projectId && firebaseConfig?.authDomain && dashboard){
  const box=document.createElement('section');
  box.className='panel study-sharing'; box.setAttribute('aria-labelledby','sharing-title');
  box.innerHTML=`<h2 id="sharing-title">Conta e acompanhamento</h2>
  <p>Estude normalmente, sem cadastro. Se desejar, use uma conta para autorizar o responsável pelo site a acompanhar seu progresso.</p>
  <button type="button" class="secondary" id="sharing-open">Acessar conta</button>
  <div id="sharing-body" hidden>
   <p id="sharing-status" role="status" aria-live="polite"></p>
   <form id="sharing-login" hidden>
    <label>E-mail <input type="email" name="email" autocomplete="email" required maxlength="254"></label>
    <label>Senha <input type="password" name="password" autocomplete="current-password" required minlength="8"></label>
    <div class="sharing-actions"><button class="primary" type="submit">Entrar</button><button class="secondary" type="button" id="sharing-register">Criar conta</button><button class="secondary" type="button" id="sharing-reset">Redefinir senha</button></div>
   </form>
   <div id="sharing-account" hidden>
    <p id="sharing-identity"></p>
    <div id="sharing-unverified" hidden><p>Confirme seu e-mail para habilitar o acompanhamento.</p><div class="sharing-actions"><button type="button" class="secondary" id="sharing-resend">Reenviar confirmação</button><button type="button" class="secondary" id="sharing-refresh">Já confirmei</button></div></div>
    <div id="sharing-controls" hidden>
     <p>Se autorizar, serão enviados seu e-mail e resumos de estudo: dias concluídos, questões respondidas, acertos de listas finalizadas, tempo registrado no cronômetro e última sincronização. Apenas você e a administração poderão consultar esses dados. As respostas individuais não serão enviadas. Você pode interromper e excluir o acompanhamento sem apagar o progresso local.</p>
     <label><input type="checkbox" id="sharing-consent"> Autorizo compartilhar os dados de estudo já salvos neste navegador e os próximos registros enquanto o acompanhamento estiver ativo nesta sessão.</label>
     <div class="sharing-actions"><button type="button" class="primary" id="sharing-enable" disabled>Ativar acompanhamento</button><button type="button" class="secondary" id="sharing-remove">Excluir dados compartilhados</button></div>
    </div>
    <div class="sharing-actions"><button type="button" class="secondary" id="sharing-logout">Sair</button><button type="button" class="secondary" id="sharing-delete-account" hidden>Excluir conta</button></div>
   </div>
   <section id="sharing-admin" hidden><h3>Painel administrativo</h3><p>Indicadores informados pelo navegador; não são uma prova de presença. O tempo é o registrado no cronômetro e os dados de cada dia são consolidados sem somar tentativas repetidas.</p>
    <button type="button" class="primary" id="sharing-list">Atualizar estudantes</button>
    <div class="sharing-table" id="sharing-students"></div><div id="sharing-detail"></div>
   </section>
  </div>`;
  dashboard.append(box);
  const $=id=>box.querySelector('#sharing-'+id), show=(id,on)=>{$(id).hidden=!on}, status=s=>{$('status').textContent=s};
  let auth,db,F,A,boot,enabled=false,epoch=0,lastHash='',pending=null,writing=false,admin=false,unsubscribe=null;
  let active=false;
  const local=()=>{if(typeof window.studyProgressSnapshot!=='function')throw Error('Atualize a página para sincronizar o progresso.');return cleanDays(window.studyProgressSnapshot());};
  const authRef=uid=>F.doc(db,'studyParticipants',uid);
  const verified=()=>Boolean(auth?.currentUser?.emailVerified);
  function stop(){
    enabled=false;epoch++;lastHash='';clearTimeout(pending);pending=null;
    if(unsubscribe){unsubscribe();unsubscribe=null}
    $('consent').checked=false;$('enable').disabled=true;
  }
  function errorText(){return 'Não foi possível concluir. Confira a conexão, o e-mail e a senha, ou tente novamente.'}
  function run(fn){return async e=>{e?.preventDefault();try{await fn()}catch(err){console.warn('Acompanhamento: operação não concluída',err?.code);status(errorText())}}}
  async function bootAuth(){
    if(boot)return boot;
    boot=(async()=>{
      const base='https://www.gstatic.com/firebasejs/13.5.1/';
      const [core,authLib,firestore]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);
      A=authLib;F=firestore;const app=core.initializeApp(firebaseConfig,'study-tracker');auth=A.getAuth(app);auth.languageCode='pt-BR';db=F.getFirestore(app);
      await A.setPersistence(auth,A.browserSessionPersistence);
      A.onAuthStateChanged(auth,()=>void renderAuth().catch(()=>status(errorText())));
    })().catch(e=>{boot=null;throw e;});
    return boot;
  }
  async function renderAuth(){
    stop();admin=false;const u=auth.currentUser;
    show('login',!u);show('account',!!u);show('admin',false);show('controls',false);
    $('students').replaceChildren();$('detail').replaceChildren();
    if(!u){status('Entre ou crie uma conta. O progresso local continua disponível.');return}
    $('identity').textContent=u.email||'Conta conectada';
    show('unverified',!u.emailVerified);show('delete-account',true);
    if(!u.emailVerified){status('E-mail ainda não confirmado. Nenhum progresso será compartilhado.');return}
    const tokenEpoch=epoch;
    const role=await F.getDocFromServer(F.doc(db,'studyAdmins',u.uid));
    if(tokenEpoch!==epoch||auth.currentUser?.uid!==u.uid)return;
    admin=role.exists();
    show('admin',admin);show('controls',!admin);show('delete-account',!admin);
    if(admin){status('Painel administrativo; os dados dos estudantes são privados.');return}
    const existing=await F.getDocFromServer(authRef(u.uid));
    if(tokenEpoch!==epoch||auth.currentUser?.uid!==u.uid)return;
    status(existing.exists()?'Há dados compartilhados nesta conta. Autorize esta sessão para continuar atualizando ou exclua-os.':'Compartilhamento desativado. Seus estudos continuam apenas neste navegador.');
  }
  async function open(){active=true;show('body',true);$('open').hidden=true;status('Carregando acesso seguro…');await bootAuth();}
  $('open').onclick=run(open);
  const fields=()=>({email:$('login').elements.email.value.trim(),password:$('login').elements.password.value});
  $('login').onsubmit=run(async()=>{const {email,password}=fields();await A.signInWithEmailAndPassword(auth,email,password);$('login').elements.password.value='';});
  $('register').onclick=run(async()=>{if(!$('login').reportValidity())return;const {email,password}=fields();const credential=await A.createUserWithEmailAndPassword(auth,email,password);$('login').elements.password.value='';await A.sendEmailVerification(credential.user);status('Enviamos um e-mail de confirmação.');});
  $('reset').onclick=run(async()=>{const email=$('login').elements.email;if(!email.reportValidity())return;await A.sendPasswordResetEmail(auth,email.value.trim());status('Se houver uma conta, você receberá instruções para redefinir a senha.');});
  $('refresh').onclick=run(async()=>{await A.reload(auth.currentUser);await A.getIdToken(auth.currentUser,true);await renderAuth()});
  $('resend').onclick=run(async()=>{await A.sendEmailVerification(auth.currentUser);status('Confirmação reenviada.')});
  $('logout').onclick=run(async()=>{stop();await A.signOut(auth);status('Você saiu. O acompanhamento nesta sessão foi interrompido.');});
  $('consent').onchange=()=>{$('enable').disabled=!$('consent').checked||enabled};
  $('enable').onclick=run(async()=>{
    if(!verified()||admin||!$('consent').checked)return;
    const u=auth.currentUser,uid=u.uid,started=epoch;
    const days=local();
    await F.runTransaction(db,async tx=>{
      if(epoch!==started||auth.currentUser?.uid!==uid||!$('consent').checked)throw Error('Consentimento não ativo');
      const ref=authRef(uid),previous=await tx.get(ref);
      tx.set(ref,{email:u.email,days:encodeDays(mergeDays(decodeDays(previous.data()?.days),days)),updatedAt:F.serverTimestamp()});
    });
    if(epoch!==started||auth.currentUser?.uid!==uid)return;
    enabled=true;lastHash=JSON.stringify(encodeDays(days));$('enable').disabled=true;status('Acompanhamento ativado nesta sessão.');
    unsubscribe=F.onSnapshot(authRef(uid),snap=>{if(enabled&&!snap.exists()&&!snap.metadata.fromCache){stop();status('Acompanhamento interrompido: os dados compartilhados foram excluídos.')}},()=>{stop();status('Acompanhamento pausado: não foi possível verificar sua autorização.')});
  });
  async function push(){
    pending=null;if(!enabled||writing||!verified()||admin)return;
    const u=auth.currentUser,uid=u.uid,started=epoch,days=local(),hash=JSON.stringify(encodeDays(days));
    if(hash===lastHash)return;
    writing=true;
    try{
      const saved=await F.runTransaction(db,async tx=>{
        if(!enabled||epoch!==started||auth.currentUser?.uid!==uid)return false;
        const ref=authRef(uid),previous=await tx.get(ref);
        if(!previous.exists())return false;
        tx.set(ref,{email:u.email,days:encodeDays(mergeDays(decodeDays(previous.data().days),days)),updatedAt:F.serverTimestamp()});
        return true;
      });
      if(epoch!==started)return;
      if(saved){lastHash=hash;status('Progresso compartilhado atualizado.')}else{stop();status('Acompanhamento interrompido.')}
    }catch{if(epoch===started)status('Sem sincronização agora. Seus estudos locais continuam salvos.')}
    finally{writing=false;if(enabled&&JSON.stringify(encodeDays(local()))!==lastHash)schedule();}
  }
  function schedule(){if(enabled&&!pending)pending=setTimeout(push,60000)}
  window.addEventListener('study-progress-changed',schedule);
  window.addEventListener('online',schedule);
  setInterval(()=>{if(active&&enabled)schedule()},60000);
  $('remove').onclick=run(async()=>{
    if(!verified()||admin)return;
    if(!confirm('Excluir do painel administrativo todos os seus dados de progresso compartilhados? O progresso deste navegador será mantido.'))return;
    const ref=authRef(auth.currentUser.uid);stop();await F.deleteDoc(ref);
    status('Dados compartilhados excluídos. Desativado.');
  });
  $('delete-account').onclick=run(async()=>{
    if(!auth.currentUser||admin||!confirm('Excluir esta conta e seus dados de acompanhamento? O progresso deste navegador será mantido.'))return;
    const u=auth.currentUser;stop();if(u.emailVerified)await F.deleteDoc(authRef(u.uid));
    try{await A.deleteUser(u);status('Conta excluída.')}catch(e){if(e.code==='auth/requires-recent-login'){status('Progresso excluído. Para excluir a conta, saia, entre novamente e repita a ação.');return}throw e}
  });
  function cell(row,content){const td=document.createElement('td');td.textContent=content;row.append(td);}
  function table(headers){const t=document.createElement('table'),h=t.createTHead().insertRow();for(const label of headers){const th=document.createElement('th');th.scope='col';th.textContent=label;h.append(th)}return [t,t.createTBody()]}
  function showDetail(data){
    const [t,body]=table(['Dia','Concluído','Respondidas','Acertos','Tempo registrado']);
    for(const d of decodeDays(data.days)){const row=body.insertRow();[d.day,d.complete?'Sim':'Não',d.answered,percent(d.correct,d.graded),Math.round(d.seconds/60)+' min'].forEach(v=>cell(row,v))}
    const h=document.createElement('h4');h.textContent='Detalhes: '+data.email;$('detail').replaceChildren(h,t);
  }
  $('list').onclick=run(async()=>{
    if(!verified()||!admin)return;
    const uid=auth.currentUser.uid;
    const result=await F.getDocsFromServer(F.query(F.collection(db,'studyParticipants'),F.orderBy('updatedAt','desc'),F.limit(100)));
    if(!admin||auth.currentUser?.uid!==uid)return;
    const [t,body]=table(['Estudante','Dias','Respondidas','Acertos','Tempo registrado','Última atualização']);
    for(const doc of result.docs){
      const data=doc.data(), s=totals(decodeDays(data.days)), row=body.insertRow(), td=document.createElement('td'), b=document.createElement('button');
      b.type='button';b.className='text-button';b.textContent=data.email;b.onclick=()=>{if(admin&&auth.currentUser?.uid===uid)showDetail(data)};td.append(b);row.append(td);
      [s.days+'/30',s.answered,percent(s.correct,s.graded),Math.round(s.seconds/60)+' min',data.updatedAt?.toDate().toLocaleString('pt-BR')||'—'].forEach(v=>cell(row,v));
    }
    $('students').replaceChildren(t);$('detail').replaceChildren();status(result.empty?'Nenhum estudante autorizou acompanhamento.':'Exibindo '+result.size+' contas com as atualizações mais recentes (até 100).');
  });
}
