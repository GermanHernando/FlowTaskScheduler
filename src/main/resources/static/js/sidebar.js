(() => {
  const app = document.querySelector('#app');
  const toggle = document.querySelector('#menuToggle');
  const backdrop = document.querySelector('#sidebarBackdrop');
  if (app && toggle) toggle.addEventListener('click', () => app.classList.toggle('sidebar-open'));
  if (app && backdrop) backdrop.addEventListener('click', () => app.classList.remove('sidebar-open'));
})();