package ar.task.scheduler.interfaces;

import ar.task.scheduler.forms.EntityForm;

public interface Editable <F extends EntityForm>{

	void copiarDatosAForm(F form);
	
	void actualizarDatosDesdeForm (F form);

}
