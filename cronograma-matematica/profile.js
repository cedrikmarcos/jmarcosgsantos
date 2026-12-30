(() => {
  const heading = document.querySelector('#dashboard .hero h1');
  const studyButton = document.querySelector('#continue');
  if (!heading || !studyButton) return;

  const storageKey = 'matematica-5-semanas-profile-v1';
  const maxLength = 60;
  const defaultHeading = heading.textContent;
  let name = null;
  try {
    const savedName = localStorage.getItem(storageKey);
    if (savedName !== null && savedName.length <= maxLength) name = savedName.trim();
  } catch {}

  const actions = document.createElement('div');
  actions.className = 'study-profile-actions';
  studyButton.before(actions);
  const editButton = document.createElement('button');
  editButton.type = 'button';
  editButton.className = 'study-profile-edit';
  editButton.setAttribute('aria-haspopup', 'dialog');
  actions.append(studyButton, editButton);

  const status = document.createElement('p');
  status.className = 'study-profile-status';
  status.setAttribute('role', 'status');
  actions.after(status);

  const dialog = document.createElement('dialog');
  dialog.className = 'study-profile-dialog';
  dialog.setAttribute('aria-labelledby', 'study-profile-title');
  dialog.setAttribute('aria-describedby', 'study-profile-description');
  dialog.innerHTML = `
    <form method="dialog" novalidate>
      <h2 id="study-profile-title"></h2>
      <p id="study-profile-description"></p>
      <label for="study-profile-name">Como podemos chamar você?</label>
      <input id="study-profile-name" type="text" autocomplete="nickname" dir="auto"
        maxlength="${maxLength}" aria-describedby="study-profile-error" required autofocus>
      <p id="study-profile-error" class="study-profile-error" role="alert"></p>
      <div class="study-profile-dialog-actions">
        <button type="submit" class="primary"></button>
        <button type="button" class="secondary"></button>
      </div>
    </form>`;
  document.body.append(dialog);

  const form = dialog.querySelector('form');
  const title = dialog.querySelector('h2');
  const description = dialog.querySelector('#study-profile-description');
  const input = dialog.querySelector('input');
  const error = dialog.querySelector('#study-profile-error');
  const submitButton = dialog.querySelector('[type="submit"]');
  const dismissButton = dialog.querySelector('[type="button"]');
  let returnFocus = studyButton;

  function renderName() {
    heading.textContent = defaultHeading;
    if (name) {
      const nameNode = document.createElement('bdi');
      nameNode.textContent = name;
      heading.replaceChildren('Seu plano de estudos, ', nameNode);
    }
    heading.classList.add('study-profile-heading');
    editButton.textContent = name ? 'Editar nome' : 'Adicionar nome';
  }

  function saveName(value) {
    name = value;
    try {
      localStorage.setItem(storageKey, value);
      status.textContent = '';
    } catch {
      if (value) status.textContent = 'Seu nome ficará disponível até você fechar ou recarregar a página.';
    }
    renderName();
  }

  function clearError() {
    input.removeAttribute('aria-invalid');
    error.textContent = '';
  }

  function openDialog(firstVisit) {
    returnFocus = firstVisit ? studyButton : editButton;
    title.textContent = firstVisit ? 'Boas-vindas!' : name ? 'Editar nome' : 'Adicionar nome';
    description.textContent = 'Seu nome personaliza esta página e fica no seu navegador.';
    submitButton.textContent = firstVisit ? 'Salvar e continuar' : 'Salvar nome';
    dismissButton.textContent = firstVisit ? 'Continuar sem nome' : 'Cancelar';
    input.value = name || '';
    clearError();
    dialog.showModal();
    if (!firstVisit) input.select();
  }

  function dismiss() {
    if (name === null) saveName('');
    dialog.close();
  }

  editButton.addEventListener('click', () => openDialog(false));
  dismissButton.addEventListener('click', dismiss);
  dialog.addEventListener('cancel', (event) => {
    event.preventDefault();
    dismiss();
  });
  dialog.addEventListener('close', () => returnFocus.focus({ preventScroll: true }));
  input.addEventListener('input', clearError);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const value = input.value.trim().replace(/\s+/g, ' ');
    if (!value || value.length > maxLength) {
      input.setAttribute('aria-invalid', 'true');
      error.textContent = value ? `Use até ${maxLength} caracteres.` : 'Digite seu nome para continuar.';
      input.focus();
      return;
    }
    saveName(value);
    dialog.close();
  });

  renderName();
  if (name === null) openDialog(true);
})();
