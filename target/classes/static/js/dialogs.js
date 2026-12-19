(function (app) {
  const { $, person } = app;
  let editedTask = null;
  let editedDate = '';
  let returnWorkspace = '#calendarWorkspace';

  function closeTaskForm() {
    $('#taskWorkspace').classList.add('is-hidden');
    if (returnWorkspace === '#calendarWorkspace') {
      $('#adminWorkspace').classList.add('is-hidden');
      $(returnWorkspace).classList.remove('is-hidden');
      document.querySelectorAll('#admin-acc [data-admin-target],[data-workspace="calendar"]').forEach((button) => button.removeAttribute('aria-current'));
      document.querySelector('[data-workspace="calendar"]').setAttribute('aria-current', 'page');
      app.render();
    } else {
      $('#adminWorkspace').classList.remove('is-hidden');
      $('#admc').classList.remove('is-hidden');
      if (app.refreshAdmin) app.refreshAdmin();
    }
  }

  function updateCompletionControl() {
    $('#completion-control').classList.toggle('is-hidden', !$('#fRequiresCompletion').checked);
  }

  app.canEdit = () => true;
  app.deny = () => app.toast('Edición bloqueada', 'Solo los administradores pueden modificar tareas y personal.');
  app.ask = (message, callback) => {
    $('#cm').textContent = message;
    $('#cfm').showModal();
    $('#cy').onclick = () => {
      $('#cfm').close();
      callback();
    };
    $('#cn').onclick = () => $('#cfm').close();
  };

  app.openDialog = (task, date) => {
    returnWorkspace = ['#calendarWorkspace', '#adminWorkspace'].find((selector) => !$(selector).classList.contains('is-hidden')) || '#calendarWorkspace';
    document.querySelectorAll('#admin-acc [data-admin-target],[data-workspace="calendar"]').forEach((button) => button.removeAttribute('aria-current'));
    $('#calendarWorkspace').classList.add('is-hidden');
    $('#adminWorkspace').classList.remove('is-hidden');
    $('#admc').classList.add('is-hidden');
    $('#taskWorkspace').classList.remove('is-hidden');
    editedTask = task;
    editedDate = date;
    $('#dt').textContent = task ? 'Editar tarea' : 'Nueva tarea';
    $('#fP').innerHTML = '<option value="">Sin asignar</option>' + app.state.people.map((item) => `<option value="${item.id}">${app.escapeHtml(item.name)}</option>`).join('');
    $('#fCategory').innerHTML = '<option value="">Sin categoría</option>' + app.state.categories.map((item) => `<option value="${item.id}">${app.escapeHtml(item.name)}</option>`).join('');
    $('#fT').value = task ? task.title : '';
    $('#fD').value = task ? task.date : date;
    $('#fH').value = task ? task.time : '';
    $('#fP').value = task ? task.p : (app.state.people[0] || {}).id || '';
    $('#fCategory').value = task ? (task.category || '') : '';
    $('#fR').value = task ? task.rep : '';
    $('#fN').value = task ? task.rem : '';
    $('#fRequiresCompletion').checked = task ? task.requiresCompletion !== false : true;
    $('#fC').checked = task ? !!task.done[date] : false;
    updateCompletionControl();
    $('#del').classList.toggle('is-hidden', !task);
    $('#fT').focus();
  };

  app.openTemplate = (template) => {
    app.openDialog(null, template.date || app.key(new Date()));
    $('#fT').value = template.title || '';
    $('#fH').value = template.time || '';
    $('#fP').value = template.p || '';
    $('#fR').value = template.rep || '';
    $('#fN').value = template.rem || '';
    $('#fRequiresCompletion').checked = template.requiresCompletion !== false;
    $('#fCategory').value = template.category || '';
    updateCompletionControl();
  };

  function initializeTaskForm() {
    $('#fRequiresCompletion').addEventListener('change', updateCompletionControl);
    $('#f').onsubmit = (event) => {
    event.preventDefault();
    const values = {
      title: $('#fT').value.trim(),
      date: $('#fD').value,
      time: $('#fH').value,
      p: $('#fP').value,
      rep: $('#fR').value,
      rem: $('#fN').value,
      category: $('#fCategory').value,
      requiresCompletion: $('#fRequiresCompletion').checked
    };
    if (!values.title || !values.date) return;
    if (!values.time && values.rem !== '') values.rem = '';

    const task = editedTask || { id: app.createId(), done: {} };
    Object.assign(task, values);
    const doneDate = editedTask && !task.rep ? task.date : editedDate;
    if ($('#fC').checked) task.done[editedTask && !values.rep ? task.date : doneDate] = 1;
    else {
      delete task.done[doneDate];
      delete task.done[task.date];
    }
    if (!editedTask) app.state.tasks.push(task);
    closeTaskForm();
    };

    $('#del').onclick = () => {
      app.ask(editedTask.rep ? 'Se eliminarán todas las repeticiones. ¿Continuar?' : '¿Eliminar esta tarea?', () => {
        app.state.tasks = app.state.tasks.filter((task) => task !== editedTask);
        closeTaskForm();
      });
    };

    $('#saveTemplate').onclick = () => {
      const title = $('#fT').value.trim();
      if (!title) {
        $('#fT').reportValidity();
        return;
      }
      app.state.templates.push({
        id: app.createId(),
        title,
        date: $('#fD').value,
        time: $('#fH').value,
        p: $('#fP').value,
        rep: $('#fR').value,
        rem: $('#fN').value,
        category: $('#fCategory').value,
        requiresCompletion: $('#fRequiresCompletion').checked
      });
      app.toast('Plantilla guardada', `“${title}” ya está disponible en Administración > Plantillas.`);
    };
  }

  document.addEventListener('task-form-loaded', initializeTaskForm);
})(window.Cronograma);
