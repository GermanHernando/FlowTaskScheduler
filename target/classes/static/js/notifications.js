(function (app) {
  const { $, person, parse } = app;

  function toast(title, message) {
    const element = document.createElement('div');
    element.className = 'toast';
    element.innerHTML = `<div><b>${app.escapeHtml(title)}</b>${app.escapeHtml(message)}</div><button aria-label="Cerrar">×</button>`;
    element.querySelector('button').onclick = () => element.remove();
    $('#toasts').replaceChildren(element);
    setTimeout(() => element.remove(), 20000);
  }

  function beep() {
    try {
      const audio = new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audio.createOscillator();
      const gain = audio.createGain();
      oscillator.connect(gain);
      gain.connect(audio.destination);
      oscillator.frequency.value = 880;
      gain.gain.value = 0.08;
      oscillator.start();
      oscillator.stop(audio.currentTime + 0.18);
    } catch (error) {
    }
  }

  function permission() {
    try {
      return 'Notification' in window ? Notification.permission : 'unsupported';
    } catch (error) {
      return 'unsupported';
    }
  }

  app.toast = toast;
  app.notifUI = () => {
    const status = permission();
    $('#nstat').textContent = status === 'granted'
      ? 'Avisos del navegador activos'
      : 'Avisos dentro de la página' + (status === 'denied' ? ' (navegador bloqueado)' : '');
    $('#nbtn').style.display = status === 'default' ? '' : 'none';
  };

  $('#nbtn').onclick = async () => {
    try {
      await Notification.requestPermission();
    } catch (error) {
    }
    app.notifUI();
  };

  app.check = () => {
    const state = app.state;
    const now = new Date();
    const from = new Date(now.getFullYear(), now.getMonth(), now.getDate() - 1);
    const to = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 2);
    state.tasks.forEach((task) => {
      if (!task.time || task.rem === '') return;
      app.occurrences(task, from, to).forEach((date) => {
        if (task.done[date]) return;
        const id = task.id + '_' + date;
        if (state.fired[id]) return;
        const at = new Date(parse(date));
        const [hour, minute] = task.time.split(':');
        at.setHours(+hour, +minute);
        const fireAt = new Date(at - (+task.rem) * 60000);
        if (now >= fireAt && now <= new Date(+at + 3600000)) {
          state.fired[id] = 1;
          const owner = person(task.p);
          const message = `${task.time}${owner ? ' · ' + owner.name : ''}`;
          toast('Recordatorio: ' + task.title, message);
          beep();
          try {
            if (permission() === 'granted') new Notification(task.title, { body: message });
          } catch (error) {
          }
        }
      });
    });
  };

  setInterval(app.check, 20000);
})(window.Cronograma);
