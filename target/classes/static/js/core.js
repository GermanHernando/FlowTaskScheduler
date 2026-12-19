window.Cronograma = (function () {
  const $ = (selector) => document.querySelector(selector);
  const HOLIDAYS = {};
  const nationalHolidaysByYear = {};
  const pendingHolidayLoads = {};
  const pad = (number) => String(number).padStart(2, '0');
  const key = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
  const parse = (value) => {
    const [year, month, day] = value.split('-').map(Number);
    return new Date(year, month - 1, day);
  };
  let state = {
    people: [],
    tasks: [],
    templates: [],
    categories: [],
    fired: {},
    list: 0,
    pin: '',
    lockEdit: 0,
    hol: {}
  };

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === 'function') {
      return window.crypto.randomUUID();
    }
    return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  function hydrateState(initialState = {}) {
    state = {
      ...state,
      ...initialState,
      people: Array.isArray(initialState.people) ? initialState.people : [],
      tasks: Array.isArray(initialState.tasks) ? initialState.tasks : [],
      templates: Array.isArray(initialState.templates) ? initialState.templates : [],
      categories: Array.isArray(initialState.categories) ? initialState.categories : [],
      fired: initialState.fired && typeof initialState.fired === 'object' ? initialState.fired : {},
      hol: initialState.hol && typeof initialState.hol === 'object' ? initialState.hol : {}
    };
    rebuildHolidays();
    return state;
  }

  state.hol = {};
  Object.assign(HOLIDAYS, state.hol);

  let current = new Date();
  current.setDate(1);
  current.setHours(0, 0, 0, 0);

  const person = (id) => state.people.find((item) => item.id === id);

  function occurrences(task, from, to) {
    const dates = [];
    const start = parse(task.date);
    if (!task.rep) {
      if (start >= from && start <= to) dates.push(task.date);
      return dates;
    }

    let date = new Date(start);
    let index = 0;
    while (date <= to && index < 600) {
      if (date >= from) dates.push(key(date));
      index++;
      if (task.rep === 'w') {
        date = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 7 * index);
      } else {
        date = new Date(start.getFullYear(), start.getMonth() + index, start.getDate());
      }
    }
    return dates;
  }

  function range(from, to) {
    const items = [];
    state.tasks.forEach((task) => {
      const owner = person(task.p);
      if (owner && !owner.on) return;
      occurrences(task, from, to).forEach((date) => {
        items.push({ k: task, d: date, done: !!task.done[date] });
      });
    });
    return items.sort((a, b) => (a.d + (a.k.time || '99')).localeCompare(b.d + (b.k.time || '99')));
  }

  function applyHolidays(holidays) {
    state.hol = holidays;
    rebuildHolidays();
  }

  function rebuildHolidays() {
    Object.keys(HOLIDAYS).forEach((date) => delete HOLIDAYS[date]);
    Object.keys(nationalHolidaysByYear).forEach((year) => {
      Object.assign(HOLIDAYS, nationalHolidaysByYear[year]);
    });
    Object.assign(HOLIDAYS, state.hol);
  }

  async function loadHolidays(year) {
    const yearKey = String(year);
    if (nationalHolidaysByYear[yearKey]) return nationalHolidaysByYear[yearKey];
    if (pendingHolidayLoads[yearKey]) return pendingHolidayLoads[yearKey];

    const request = fetch(`https://api.argentinadatos.com/v1/feriados/${yearKey}`)
      .then((response) => {
        if (!response.ok) throw new Error(`La API respondió con estado ${response.status}.`);
        return response.json();
      })
      .then((items) => {
        if (!Array.isArray(items)) throw new Error('La respuesta de la API no tiene el formato esperado.');
        const holidays = {};
        items.forEach((item) => {
          if (!item || typeof item.fecha !== 'string' || !item.fecha.startsWith(yearKey + '-') || typeof item.nombre !== 'string') {
            throw new Error('La API devolvió un feriado con datos inválidos.');
          }
          holidays[item.fecha] = item.nombre;
        });
        nationalHolidaysByYear[yearKey] = holidays;
        rebuildHolidays();
        return holidays;
      });

    pendingHolidayLoads[yearKey] = request;
    try {
      return await request;
    } finally {
      delete pendingHolidayLoads[yearKey];
    }
  }

  function hasNationalHolidays(year) {
    return !!nationalHolidaysByYear[String(year)];
  }

  function refreshHolidays(year) {
    delete nationalHolidaysByYear[String(year)];
    rebuildHolidays();
    return loadHolidays(year);
  }

  function removeHoliday(date) {
    delete state.hol[date];
    rebuildHolidays();
  }

  const fragmentCache = {};
  async function loadFragment(url, container) {
    if (typeof container === 'string') container = $(container);
    if (!container) return null;
    try {
      if (!fragmentCache[url]) {
        const response = await fetch(url);
        if (!response.ok) throw new Error('No se pudo cargar ' + url);
        fragmentCache[url] = await response.text();
      }
      container.innerHTML = fragmentCache[url];
      return container;
    } catch (error) {
      container.innerHTML = "<p class='err'>No se pudo cargar el formulario.</p>";
      return null;
    }
  }

  return {
    $,
    HOLIDAYS,
    createId,
    hydrateState,
    key,
    parse,
    person,
    occurrences,
    range,
    applyHolidays,
    loadHolidays,
    hasNationalHolidays,
    refreshHolidays,
    removeHoliday,
    loadFragment,
    get state() { return state; },
    set state(value) { state = value; },
    get current() { return current; },
    set current(value) { current = value; }
  };
})();
