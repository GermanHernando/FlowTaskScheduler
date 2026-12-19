(function (app) {
  const { $, parse, person, occurrences, HOLIDAYS } = app;
  let activeView = 'summary';
  let adminMarkupLoaded = false;
  let adminMarkupPromise = null;
  let peopleMode = 'add';
  let peoplePage = 1;
  const peoplePageSize = 10;

  function message(text) {
    const element = $('#aMsg');
    if (element) element.textContent = text;
  }

  function showAdminView(viewName) {
    activeView = viewName;
    document.querySelectorAll('#admc [data-admin-view]').forEach((view) => {
      view.classList.toggle('is-active', view.dataset.adminView === viewName);
    });
    document.querySelectorAll('#admin-acc [data-admin-target]').forEach((button) => {
      if (button.dataset.adminTarget === viewName) button.setAttribute('aria-current', 'page');
      else button.removeAttribute('aria-current');
    });
    document.querySelector('[data-workspace="calendar"]').removeAttribute('aria-current');
    $('#calendarWorkspace').classList.add('is-hidden');
    $('#taskWorkspace').classList.add('is-hidden');
    $('#admc').classList.remove('is-hidden');
    $('#adminWorkspace').classList.remove('is-hidden');
  }

  function showPersonEditor(selectedPerson) {
    const container = $('#user-edit-container');
    container.innerHTML = '';
    if (!selectedPerson) {
      $('#admin-user-browser').classList.remove('is-hidden');
      return;
    }

    container.appendChild($('#user-edit-template').content.cloneNode(true));
    $('#user-edit-id').value = selectedPerson.id;
    $('#user-edit-name').value = selectedPerson.firstName || selectedPerson.name.split(' ')[0] || '';
    $('#user-edit-surname').value = selectedPerson.surname || selectedPerson.name.split(' ').slice(1).join(' ') || '';
    $('#user-edit-email').value = selectedPerson.email || '';
    $('#user-edit-role').value = selectedPerson.role || '';
    $('#admin-user-browser').classList.add('is-hidden');
    $('#user-edit-name').focus();
    $('#user-edit-form').scrollIntoView({ block: 'start' });
  }

  function showPeopleMode(mode) {
    peopleMode = mode;
    showPersonEditor(null);
    $('#admin-user-add-view').classList.toggle('is-hidden', mode !== 'add');
    $('#admin-user-edit-view').classList.toggle('is-hidden', mode !== 'edit');
    document.querySelectorAll('[data-people-mode]').forEach((button) => {
      const selected = button.dataset.peopleMode === mode;
      button.setAttribute('aria-pressed', String(selected));
      button.classList.toggle('pri', selected);
    });
  }

  function renderPeopleList() {
    const state = app.state;
    const query = $('#user-search').value.trim().toLocaleLowerCase();
    const filtered = state.people.filter((item) => {
      const text = `${item.name} ${item.email || ''} ${item.role || ''}`.toLocaleLowerCase();
      return text.includes(query);
    });
    const pageCount = Math.max(1, Math.ceil(filtered.length / peoplePageSize));
    peoplePage = Math.min(peoplePage, pageCount);
    const start = (peoplePage - 1) * peoplePageSize;
    const peopleOnPage = filtered.slice(start, start + peoplePageSize);
    $('#admin-user-count').textContent = filtered.length
      ? `Mostrando ${start + 1}-${Math.min(start + peoplePageSize, filtered.length)} de ${filtered.length} personas`
      : 'No se encontraron personas.';
    $('#admin-user-list').innerHTML = peopleOnPage.map((item) => `
      <div class='admin-user-row' data-user-row='${item.id}'>
        <div class='admin-user-details'>
          <strong>${app.escapeHtml(item.name)}</strong>
          <small>${app.escapeHtml(item.email || '')}${item.role ? ' · ' + app.escapeHtml(item.role) : ''}</small>
        </div>
        <button class='btn' data-user-edit='${item.id}'>Editar</button>
        <button class='btn dng' data-prm='${item.id}'>Quitar</button>
      </div>`).join('') || `<p class='mut'>No hay personas para mostrar.</p>`;
    $('#admin-user-pagination').innerHTML = pageCount > 1
      ? `<button class='btn' data-people-page='prev' ${peoplePage === 1 ? 'disabled' : ''}>Anterior</button><span>Página ${peoplePage} de ${pageCount}</span><button class='btn' data-people-page='next' ${peoplePage === pageCount ? 'disabled' : ''}>Siguiente</button>`
      : '';
  }

  function loadAdminMarkup() {
    if (adminMarkupLoaded) return Promise.resolve();
    if (!adminMarkupPromise) {
      adminMarkupPromise = Promise.resolve().then(() => {
        const requiredElements = [
          '#admin-summary',
          '#admin-month-name',
          '#admin-template-list',
          '#admin-view-users',
          '#admin-view-holidays',
          '#admin-view-bulk',
          '#admin-user-add-view',
          '#user-form',
          '#user-name',
          '#user-surname',
          '#user-email',
          '#user-role',
          '#admin-user-message',
          '#admin-user-edit-view',
          '#admin-user-browser',
          '#admin-user-list',
          '#user-search',
          '#admin-user-pagination',
          '#user-edit-container',
          '#user-edit-template',
          '#admin-user-edit-status',
          '#admin-holiday-list',
          '#admin-bulk-days',
          '#admin-bulk-people',
          '#bFix'
        ];
        if (requiredElements.some((selector) => !$(selector))) {
          throw new Error('No se pudieron cargar todas las secciones de administración.');
        }
        adminMarkupLoaded = true;
      }).catch((error) => {
        adminMarkupPromise = null;
        throw error;
      });
    }
    return adminMarkupPromise;
  }

  async function renderAdmin() {
    await loadAdminMarkup();
    const state = app.state;
    const today = app.key(new Date());
    const first = new Date(app.current);
    const last = new Date(app.current.getFullYear(), app.current.getMonth() + 1, 0);
    const all = [];
    state.tasks.forEach((task) => occurrences(task, first, last).forEach((date) => {
      all.push({ k: task, d: date, done: !!task.done[date] });
    }));

    const rows = [...state.people, { id: '', name: 'Sin asignar' }].map((item) => {
      const assigned = all.filter((task) => (task.k.p || '') === item.id);
      const completed = assigned.filter((task) => task.k.requiresCompletion !== false && task.done).length;
      const late = assigned.filter((task) => task.k.requiresCompletion !== false && !task.done && task.d < today).length;
      return `<tr><td>${app.escapeHtml(item.name)}</td><td>${assigned.length}</td><td>${completed}</td><td class='${late ? 'bad' : ''}'>${late}</td></tr>`;
    }).join('');
    const weekdays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];

    $('#admin-month-name').textContent = app.monthName();
    $('#admin-summary').innerHTML = `<table><tr><th>Persona</th><th>Asignadas</th><th>Hechas</th><th>Atrasadas</th></tr>${rows}</table>`;

    renderPeopleList();
    $('#admin-holiday-list').innerHTML = Object.keys(state.hol).sort().map((date) => `<div class='admin-row'><span class='admin-holiday-name'>${parse(date).toLocaleDateString('es-AR', { day: 'numeric', month: 'long', year: 'numeric' })} · ${app.escapeHtml(state.hol[date])}</span><button class='btn' data-hrm='${date}' aria-label='Quitar feriado'>×</button></div>`).join('');
    $('#admin-bulk-days').innerHTML = weekdays.map((day, index) => `<label class='admin-choice'><input type='checkbox' class='ck' data-bd='${index}' ${index > 0 && index < 6 ? 'checked' : ''}> ${day}</label>`).join('');
    $('#admin-bulk-people').innerHTML = state.people.map((item) => `<label class='admin-choice'><input type='checkbox' class='ck' data-bp='${item.id}' checked> ${app.escapeHtml(item.name)}</label>`).join('') || `<span class='mut'>Agregá personal primero.</span>`;
    $('#bCategory').innerHTML = '<option value="">Sin categoría</option>' + state.categories.map((item) => `<option value="${item.id}">${app.escapeHtml(item.name)}</option>`).join('');
    $('#admin-category-list').innerHTML = state.categories.map((item) => `<div class='admin-category-row'><input class='admin-category-color' type='color' value='${item.c}' data-category-color='${item.id}' aria-label='Color'><input class='admin-category-name' value='${app.escapeHtml(item.name)}' data-category-name='${item.id}' aria-label='Nombre de categoría'><button class='btn dng' data-category-remove='${item.id}'>Eliminar</button></div>`).join('') || `<p class='mut'>Sin categorías cargadas.</p>`;
    $('#bFix').innerHTML = state.people.map((item) => `<div class='admin-fixed-user'><b class='admin-fixed-name'>${app.escapeHtml(item.name)}</b>${weekdays.map((day, index) => `<label class='admin-choice'><input type='checkbox' class='ck' data-fp='${item.id}' data-fd='${index}'> ${day}</label>`).join('')}</div>`).join('');
    $('#admin-template-list').innerHTML = state.templates.map((template) => `<div class='admin-template-row'><div class='admin-template-details'><strong>${app.escapeHtml(template.title)}</strong><small>${template.date ? parse(template.date).toLocaleDateString('es-AR') : 'Sin fecha'}${template.time ? ' · ' + app.escapeHtml(template.time) : ''}</small></div><button class='btn' data-template-use='${template.id}'>Usar</button><button class='btn dng' data-template-delete='${template.id}' aria-label='Eliminar plantilla ${app.escapeHtml(template.title)}'>Eliminar</button></div>`).join('') || `<p class='mut'>Todavía no hay plantillas guardadas.</p>`;
    showAdminView(activeView);
  }

  app.refreshAdmin = renderAdmin;

  document.querySelectorAll('#admin-acc [data-admin-target]').forEach((button) => {
    button.addEventListener('click', () => {
      showAdminView(button.dataset.adminTarget);
      renderAdmin().catch((error) => {
        console.error('No se pudo cargar la sección de administración.', error);
        app.toast('No se pudo cargar la sección', 'Verificá que los formularios de administración estén disponibles.');
      });
    });
  });

  document.addEventListener('click', async (event) => {
    const target = event.target.closest('[data-a],[data-prm],[data-hrm],[data-template-use],[data-template-delete],[data-category-remove],[data-user-edit],[data-user-cancel],[data-people-mode],[data-people-page]');
    if (!target) return;
    const state = app.state;
    if (target.dataset.peopleMode) {
      try {
        await loadAdminMarkup();
      } catch (error) {
        console.error('No se pudieron cargar los formularios de usuarios.', error);
        app.toast('No se pudieron cargar los formularios', 'Verificá que estén disponibles los formularios de alta y edición.');
        return;
      }
      showPeopleMode(target.dataset.peopleMode);
      if (peopleMode === 'edit') renderPeopleList();
      return;
    }
    if (target.dataset.peoplePage) {
      peoplePage += target.dataset.peoplePage === 'next' ? 1 : -1;
      renderPeopleList();
      return;
    }
    if (target.dataset.templateUse) {
      const template = state.templates.find((item) => item.id === target.dataset.templateUse);
      if (template) app.openTemplate(template);
      return;
    }
    if (target.dataset.templateDelete) {
      const template = state.templates.find((item) => item.id === target.dataset.templateDelete);
      if (!template) return;
      app.ask(`¿Eliminar la plantilla “${template.title}”?`, () => {
        state.templates = state.templates.filter((item) => item !== template);
        renderAdmin();
      });
      return;
    }
    if (target.dataset.userEdit) {
      const selectedPerson = person(target.dataset.userEdit);
      if (!selectedPerson) return;
      showPeopleMode('edit');
      $('#admin-user-edit-status').textContent = '';
      showPersonEditor(selectedPerson);
      return;
    }
    if (target.hasAttribute('data-user-cancel')) {
      showPersonEditor(null);
      return;
    }
    if (target.dataset.prm) {
      const selectedPerson = person(target.dataset.prm);
      app.ask(`¿Quitar a ${selectedPerson.name}? Sus tareas quedarán sin asignar.`, () => {
        state.people = state.people.filter((item) => item !== selectedPerson);
        state.tasks.forEach((task) => {
          if (task.p === selectedPerson.id) task.p = '';
        });
        app.render();
        renderAdmin();
      });
      return;
    }
    if (target.dataset.hrm) {
      app.removeHoliday(target.dataset.hrm);
      app.render();
      renderAdmin();
      return;
    }
    if (target.dataset.categoryRemove) {
      const category = state.categories.find((item) => item.id === target.dataset.categoryRemove);
      if (!category) return;
      app.ask(`¿Eliminar la categoría “${category.name}”? Las tareas quedarán sin categoría.`, () => {
        state.categories = state.categories.filter((item) => item !== category);
        state.tasks.forEach((task) => {
          if (task.category === category.id) task.category = '';
        });
        state.templates.forEach((template) => {
          if (template.category === category.id) template.category = '';
        });
        app.render();
        renderAdmin();
      });
      return;
    }

    const action = target.dataset.a;
    if (action === 'ac') {
      const name = $('#category-name').value.trim();
      if (!name) {
        $('#admin-category-message').textContent = 'Ingresá el nombre de la categoría.';
        return;
      }
      if (state.categories.some((item) => item.name.toLowerCase() === name.toLowerCase())) {
        $('#admin-category-message').textContent = 'Ya existe una categoría con ese nombre.';
        return;
      }
      state.categories.push({
        id: app.createId(),
        name,
        c: $('#category-color').value
      });
      $('#category-name').value = '';
      $('#admin-category-message').textContent = 'Categoría agregada.';
      app.render();
      await renderAdmin();
    }
    else if (action === 'ap') {
      const firstName = $('#user-name').value.trim();
      const surname = $('#user-surname').value.trim();
      const email = $('#user-email').value.trim();
      const role = $('#user-role').value;
      const userMessage = $('#admin-user-message');

      if (!firstName || !surname || !email) {
        userMessage.textContent = 'Completá nombre, apellido y correo.';
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        userMessage.textContent = 'Ingresá un correo electrónico válido.';
        return;
      }
      if (state.people.some((item) => (item.email || '').toLowerCase() === email.toLowerCase())) {
        userMessage.textContent = 'Ya existe un usuario con ese correo.';
        return;
      }

      state.people.push({
        id: app.createId(),
        name: `${firstName} ${surname}`,
        firstName,
        surname,
        email,
        role,
        on: 1
      });
      $('#user-name').value = '';
      $('#user-surname').value = '';
      $('#user-email').value = '';
      $('#user-role').selectedIndex = 0;
      app.render();
      await renderAdmin();
      $('#admin-user-message').textContent = 'Usuario agregado.';
    }
    else if (action === 'bk') {
      const title = $('#bT').value.trim();
      const from = $('#bD1').value;
      const to = $('#bD2').value;
      const days = [...document.querySelectorAll('#admc [data-bd]:checked')].map((item) => +item.dataset.bd);
      const selectedPeople = [...document.querySelectorAll('#admc [data-bp]:checked')].map((item) => item.dataset.bp);
      const mode = $('#bM').value;
      const skipHolidays = $('#bF').checked;
      const time = $('#bH').value;
      if (!title || !from || !to) return message('Completá la tarea y las fechas.');
      if (to < from) return message('La fecha final es anterior a la inicial.');
      const fixedDays = {};
      document.querySelectorAll('#admc [data-fp]:checked').forEach((item) => {
        (fixedDays[item.dataset.fp] = fixedDays[item.dataset.fp] || []).push(+item.dataset.fd);
      });
      if (mode !== 'fix' && !days.length) return message('Elegí al menos un día de la semana.');
      if (mode === 'fix' && !Object.keys(fixedDays).length) return message('Marcá al menos un día para alguna persona.');
      if (mode !== 'none' && mode !== 'fix' && !selectedPeople.length) return message('Elegí al menos una persona.');

      const tasks = [];
      const end = parse(to);
      let index = 0;
      for (let date = parse(from); date <= end; date.setDate(date.getDate() + 1)) {
        const dateKey = app.key(date);
        if ((mode !== 'fix' && !days.includes(date.getDay())) || (skipHolidays && HOLIDAYS[dateKey])) continue;
        const owners = mode === 'fix'
          ? Object.keys(fixedDays).filter((id) => fixedDays[id].includes(date.getDay()))
          : mode === 'rot'
            ? [selectedPeople[index++ % selectedPeople.length]]
            : mode === 'all' ? selectedPeople : [''];
        owners.forEach((owner) => tasks.push({
          id: app.createId(),
          title,
          date: dateKey,
          time,
          p: owner,
          rep: '',
          rem: time ? $('#bN').value : '',
          category: $('#bCategory').value,
          requiresCompletion: $('#bRequiresCompletion').checked,
          done: {}
        }));
      }
      if (!tasks.length) return message('Con esas opciones no se generó ninguna tarea.');
      if (tasks.length > 500) return message('Son demasiadas tareas (' + tasks.length + '). Acortá el rango.');
      state.tasks.push(...tasks);
      state.lastBulk = tasks.map((task) => task.id);
      app.render();
      renderAdmin();
      message('Se crearon ' + tasks.length + ' tareas.');
    } else if (action === 'ub') {
      const ids = state.lastBulk || [];
      state.tasks = state.tasks.filter((task) => !ids.includes(task.id));
      state.lastBulk = [];
      app.render();
      renderAdmin();
      message(ids.length ? 'Se deshizo la última carga.' : 'No hay una carga para deshacer.');
    } else if (action === 'ah') {
      const date = $('#hD').value;
      const name = $('#hN').value.trim();
      if (date && name) {
        app.applyHolidays({ ...state.hol, [date]: name });
        app.render();
        renderAdmin();
      } else message('Completá la fecha y el nombre.');
    }
  });

  $('#admc').addEventListener('submit', async (event) => {
    if (event.target.id === 'category-form') {
      event.preventDefault();
      const addButton = event.target.querySelector('[data-a="ac"]');
      if (addButton) addButton.click();
      return;
    }
    if (event.target.id !== 'user-edit-form') return;
    event.preventDefault();
    const state = app.state;
    const selectedPerson = person($('#user-edit-id').value);
    if (!selectedPerson) {
      $('#admin-user-edit-status').textContent = 'No se encontró el usuario seleccionado.';
      showPersonEditor(null);
      return;
    }
    const firstName = $('#user-edit-name').value.trim();
    const surname = $('#user-edit-surname').value.trim();
    const email = $('#user-edit-email').value.trim();
    if (!firstName || !surname || !email) {
      $('#user-edit-message').textContent = 'Completá nombre, apellido y correo.';
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      $('#user-edit-message').textContent = 'Ingresá un correo electrónico válido.';
      return;
    }
    if (state.people.some((item) => item !== selectedPerson && (item.email || '').toLowerCase() === email.toLowerCase())) {
      $('#user-edit-message').textContent = 'Ya existe un usuario con ese correo.';
      return;
    }
    selectedPerson.firstName = firstName;
    selectedPerson.surname = surname;
    selectedPerson.name = `${firstName} ${surname}`;
    selectedPerson.email = email;
    selectedPerson.role = $('#user-edit-role').value;
    if ($('#user-reset-password').checked) selectedPerson.password = null;
    app.render();
    showPersonEditor(null);
    await renderAdmin();
    $('#admin-user-edit-status').textContent = 'Datos actualizados.';
  });

  $('#admc').addEventListener('input', (event) => {
    if (event.target.id !== 'user-search') return;
    peoplePage = 1;
    renderPeopleList();
  });

  $('#admc').addEventListener('change', (event) => {
    const target = event.target;
    if (target.dataset.categoryColor) {
      const category = app.state.categories.find((item) => item.id === target.dataset.categoryColor);
      if (category) {
        category.c = target.value;
        app.render();
      }
    } else if (target.dataset.categoryName) {
      const category = app.state.categories.find((item) => item.id === target.dataset.categoryName);
      if (category) {
        const name = target.value.trim();
        if (name) {
          category.name = name;
          app.render();
        } else {
          target.value = category.name;
        }
      }
    } else if (target.id === 'bM') {
      $('#bFix').classList.toggle('is-hidden', target.value !== 'fix');
    }
  });
})(window.Cronograma);
