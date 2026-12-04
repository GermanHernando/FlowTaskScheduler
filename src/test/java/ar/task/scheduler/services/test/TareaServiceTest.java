package ar.task.scheduler.services.test;

import ar.task.scheduler.models.Tarea;
import ar.task.scheduler.models.helpers.TareaHelperTest;
import ar.task.scheduler.services.CRUDService;


public class TareaServiceTest extends BaseServiceTest<Tarea, CRUDService<Tarea>>{

	@Override
	protected Tarea crearEntidadValida() {
		return TareaHelperTest.crearEntidadValida();
	}

}
