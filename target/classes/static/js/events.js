(function (app) {
  const { $, person } = app;
  const appElement = $('#app');
  const menuToggle = $('#menuToggle');
  const sidebarContent = $('#sidebarContent');
  const closeSidebar = () => {
    appElement.classList.remove('sidebar-open');
    menuToggle.setAttribute('aria-expanded', 'false');
    menuToggle.setAttribute('aria-label', 'Mostrar panel');
    sidebarContent.setAttribute('aria-hidden', 'true');
  };
  const openSidebar = () => {
    appElement.classList.add('sidebar-open');
    menuToggle.setAttribute('aria-expanded', 'true');
    menuToggle.setAttribute('aria-label', 'Ocultar panel');
    sidebarContent.setAttribute('aria-hidden', 'false');
  };

  if (matchMedia('(max-width: 860px)').matches) closeSidebar();
  else sidebarContent.setAttribute('aria-hidden', 'false');
  menuToggle.onclick = () => {
    if (appElement.classList.contains('sidebar-open')) closeSidebar();
    else openSidebar();
  };
  $('#sidebarBackdrop').onclick = closeSidebar;
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && appElement.classList.contains('sidebar-open')) {
      closeSidebar();
      menuToggle.focus();
    }
  });

  document.addEventListener('click', (event) => {
    const workspaceLink = event.target.closest('[data-workspace="calendar"]');
    if (workspaceLink) {
      const adminWorkspace = $('#adminWorkspace');
      const taskWorkspace = $('#taskWorkspace');
      const calendarWorkspace = $('#calendarWorkspace');
      if (adminWorkspace) adminWorkspace.classList.add('is-hidden');
      if (taskWorkspace) taskWorkspace.classList.add('is-hidden');
      if (calendarWorkspace) calendarWorkspace.classList.remove('is-hidden');
      document.querySelectorAll('#admin-acc [data-admin-target],#admin-acc [data-workspace]').forEach((button) => button.removeAttribute('aria-current'));
      workspaceLink.setAttribute('aria-current', 'page');
      app.render();
      return;
    }

    const target = event.target.closest('[data-ed],[data-tg],[data-rm],.day[data-d]');
    if (!target) return;
    if (!target.dataset.tg && !app.canEdit()) return app.deny();
    if (target.dataset.tg) {
      const selectedPerson = person(target.dataset.tg);
      selectedPerson.on = selectedPerson.on ? 0 : 1;
      app.render();
    } else if (target.dataset.rm) {
      const selectedPerson = person(target.dataset.rm);
      app.ask(`¿Quitar a ${selectedPerson.name}? Sus tareas quedarán sin asignar.`, () => {
        app.state.people = app.state.people.filter((item) => item !== selectedPerson);
        app.render();
      });
    } else if (target.dataset.ed) {
      const [id, date] = target.dataset.ed.split('|');
      app.openDialog(app.state.tasks.find((task) => task.id === id), date);
    } else {
      app.openDialog(null, target.dataset.d);
    }
  });

  document.addEventListener('change', (event) => {
    if (!event.target.dataset.ck) return;
    const [id, date] = event.target.dataset.ck.split('|');
    const task = app.state.tasks.find((item) => item.id === id);
    if (event.target.checked) task.done[date] = 1;
    else delete task.done[date];
    app.render();
  });

  $('#prev').onclick = () => {
    app.current.setMonth(app.current.getMonth() - 1);
    app.render();
  };
  $('#next').onclick = () => {
    app.current.setMonth(app.current.getMonth() + 1);
    app.render();
  };
  $('#today').onclick = () => {
    app.current = new Date();
    app.current.setDate(1);
    app.current.setHours(0, 0, 0, 0);
    app.render();
  };
  $('#view').onclick = () => {
    app.state.list = app.state.list ? 0 : 1;
    app.render();
  };
  $('#new').onclick = () => {
    if (!app.canEdit()) return app.deny();
    app.openDialog(null, app.key(new Date()));
  };

})(window.Cronograma);
