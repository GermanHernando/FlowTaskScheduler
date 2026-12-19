(function (app) {
  const { $, key, parse, person, range, HOLIDAYS } = app;
  const monthName = () => app.current.toLocaleDateString('es-AR', { month: 'long', year: 'numeric' });
  const requestingHolidayYears = new Set();
  const failedHolidayYears = new Set();

  function showHolidayLoadError(year) {
    const status = $('#holiday-api-status');
    status.textContent = `No se pudieron cargar los feriados nacionales de ${year}. Revisá la conexión e intentá nuevamente. `;
    const retry = document.createElement('button');
    retry.type = 'button';
    retry.className = 'btn holiday-api-retry';
    retry.textContent = 'Reintentar';
    retry.onclick = () => {
      failedHolidayYears.delete(year);
      loadNationalHolidays(year, true);
    };
    status.appendChild(retry);
  }

  function loadNationalHolidays(year, refresh) {
    if (requestingHolidayYears.has(year)) return;
    if (!refresh && app.hasNationalHolidays(year)) return;
    if (!refresh && failedHolidayYears.has(year)) {
      showHolidayLoadError(year);
      return;
    }

    requestingHolidayYears.add(year);
    const status = $('#holiday-api-status');
    status.textContent = `Cargando feriados nacionales de ${year}...`;
    const request = refresh ? app.refreshHolidays(year) : app.loadHolidays(year);
    request.then(() => {
      requestingHolidayYears.delete(year);
      failedHolidayYears.delete(year);
      if (app.current.getFullYear() === year) app.render();
    }, () => {
      requestingHolidayYears.delete(year);
      failedHolidayYears.add(year);
      if (app.current.getFullYear() === year) showHolidayLoadError(year);
    });
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"]/g, (character) => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;'
    })[character]);
  }

  function render() {
    const year = app.current.getFullYear();
    if (app.hasNationalHolidays(year)) $('#holiday-api-status').textContent = '';
    else loadNationalHolidays(year, false);

    const state = app.state;
    const current = app.current;
    $('#mt').textContent = monthName();
    const first = new Date(current);
    const last = new Date(current.getFullYear(), current.getMonth() + 1, 0);
    const items = range(first, last);
    const trackedItems = items.filter((item) => item.k.requiresCompletion !== false);
    const completed = trackedItems.filter((item) => item.done).length;
    const percent = trackedItems.length ? Math.round(completed / trackedItems.length * 100) : 0;

    $('#ring').style.setProperty('--p', percent);
    $('#pct').textContent = percent + '%';
    $('#pn').textContent = trackedItems.length + (trackedItems.length === 1 ? ' tarea para marcar' : ' tareas para marcar') + ' este mes';
    $('#ps').textContent = `${completed} completadas · ${trackedItems.length - completed} pendientes`;
    $('#chips').innerHTML = state.people.map((item) => `<span class="chip ${item.on ? '' : 'off'}"><button class="nm" data-tg="${item.id}" title="Mostrar u ocultar">${escapeHtml(item.name)}</button><button class="x" data-rm="${item.id}" aria-label="Quitar ${escapeHtml(item.name)}">×</button></span>`).join('') || '<span class="empty">Agregá a alguien del equipo.</span>';
    $('#view').textContent = state.list ? 'Ver calendario' : 'Ver lista';
    $('#pcount').textContent = state.people.length ? `${state.people.filter((item) => item.on).length} de ${state.people.length} visibles` : 'sin personal';

    const today = key(new Date());
    if (state.list) {
      let html = '';
      let lastDate = '';
      if (!items.length) html = '<div class="empty" style="padding:24px">No hay tareas este mes. Creá una con “Nueva tarea”.</div>';
      items.forEach((item) => {
        if (item.d !== lastDate) {
          lastDate = item.d;
          html += `<div class="row hd">${parse(item.d).toLocaleDateString('es-AR', { weekday: 'long', day: 'numeric', month: 'long' })}${HOLIDAYS[item.d] ? ' · ' + HOLIDAYS[item.d] : ''}</div>`;
        }
        const owner = person(item.k.p);
        const category = state.categories.find((categoryItem) => categoryItem.id === item.k.category);
        const requiresCompletion = item.k.requiresCompletion !== false;
        const done = requiresCompletion && item.done;
        const completionControl = requiresCompletion
          ? `<input type="checkbox" class="ck" data-ck="${item.k.id}|${item.d}" ${done ? 'checked' : ''} aria-label="Completada">`
          : `<span class="completion-spacer" aria-hidden="true"></span>`;
        html += `<div class="row ${done ? 'done' : ''}">${completionControl}<div class="t"><b>${escapeHtml(item.k.title)}</b><br><small>${item.k.time || 'Todo el día'} · ${owner ? escapeHtml(owner.name) : 'Sin asignar'}${category ? ' · ' + escapeHtml(category.name) : ''}${item.k.rep ? ' · se repite' : ''}</small></div><button class="btn" data-ed="${item.k.id}|${item.d}">Editar</button></div>`;
      });
      $('#cal').className = 'cal list';
      $('#cal').innerHTML = html;
    } else {
      const weekdays = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
      let html = '<div class="wk">' + weekdays.map((day) => `<div>${day}</div>`).join('') + '</div><div class="grid">';
      for (let index = 0; index < first.getDay(); index++) html += '<div class="day out"></div>';
      const byDate = {};
      items.forEach((item) => (byDate[item.d] = byDate[item.d] || []).push(item));
      for (let day = 1; day <= last.getDate(); day++) {
        const dateKey = key(new Date(current.getFullYear(), current.getMonth(), day));
        const dayItems = byDate[dateKey] || [];
        html += `<div class="day ${HOLIDAYS[dateKey] ? 'hol' : ''} ${dateKey === today ? 'today' : ''}" data-d="${dateKey}" tabindex="0"><span class="n">${day}</span>${HOLIDAYS[dateKey] ? `<span class="hl" title="${HOLIDAYS[dateKey]}">${HOLIDAYS[dateKey]}</span>` : ''}`;
        html += dayItems.slice(0, 3).map((item) => {
          const category = state.categories.find((categoryItem) => categoryItem.id === item.k.category);
          const requiresCompletion = item.k.requiresCompletion !== false;
          const done = requiresCompletion && item.done;
          return `<button class="pill ${done ? 'done' : ''} ${requiresCompletion && !done && item.d < today ? 'late' : ''}" style="--c:${category ? category.c : '#888'}" data-ed="${item.k.id}|${item.d}"><span>${escapeHtml(item.k.title)}</span>${item.k.time ? `<i>${item.k.time}</i>` : ''}</button>`;
        }).join('');
        html += (dayItems.length > 3 ? `<span class="more">+${dayItems.length - 3} más</span>` : '') + '</div>';
      }
      const tail = (7 - (first.getDay() + last.getDate()) % 7) % 7;
      for (let index = 0; index < tail; index++) html += '<div class="day out"></div>';
      $('#cal').className = 'cal';
      $('#cal').innerHTML = html + '</div>';
    }

    const now = new Date();
    const upcoming = range(
      new Date(now.getFullYear(), now.getMonth(), now.getDate() - 30),
      new Date(now.getFullYear(), now.getMonth(), now.getDate() + 30)
    ).filter((item) => item.k.requiresCompletion === false ? item.d >= today : !item.done);
    const late = upcoming.filter((item) => item.k.requiresCompletion !== false && item.d < today).slice(-2);
    const next = upcoming.filter((item) => item.d >= today).slice(0, 5);
    $('#up').innerHTML = [...late.map((item) => [item, 1]), ...next.map((item) => [item, 0])].map(([item, isLate]) => {
      const date = parse(item.d);
      const owner = person(item.k.p);
      const category = state.categories.find((categoryItem) => categoryItem.id === item.k.category);
      return `<button class="upi ${isLate ? 'late' : ''}" data-ed="${item.k.id}|${item.d}"><span class="dt"><b>${date.getDate()}</b>${date.toLocaleDateString('es-AR', { month: 'short' })}</span><span class="t"><span>${escapeHtml(item.k.title)}</span><small>${isLate ? 'Atrasada · ' : ''}${item.k.time || 'Todo el día'}${owner ? ' · ' + escapeHtml(owner.name) : ''}${category ? ' · ' + escapeHtml(category.name) : ''}</small></span></button>`;
    }).join('') || '<div class="empty">Todo al día. No hay tareas pendientes.</div>';
    app.notifUI();
  }

  app.escapeHtml = escapeHtml;
  app.monthName = monthName;
  app.render = render;
})(window.Cronograma);
