const app = window.Cronograma;

app.render();
app.check();
const taskFormContainer = document.querySelector('#task-form-container');
if (!taskFormContainer || !taskFormContainer.querySelector('#f')) {
  app.loadFragment('formTarea.html', '#task-form-container').then(() => {
    document.dispatchEvent(new CustomEvent('task-form-loaded'));
  });
} else {
  document.dispatchEvent(new CustomEvent('task-form-loaded'));
}
const confirmationContainer = document.querySelector('#confirm-form-container');
if (!confirmationContainer || !confirmationContainer.querySelector('#cm')) {
  app.loadFragment('formConfirmacion.html', '#confirm-form-container');
}
