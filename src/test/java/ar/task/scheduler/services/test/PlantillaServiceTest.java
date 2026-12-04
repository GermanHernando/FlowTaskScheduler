package ar.task.scheduler.services.test;

import ar.task.scheduler.models.Plantilla;
import ar.task.scheduler.models.helpers.PlantillaHelperTest;
import ar.task.scheduler.services.CRUDService;


public class PlantillaServiceTest extends BaseServiceTest<Plantilla,CRUDService<Plantilla>> {

	@Override
	protected Plantilla crearEntidadValida() {
		return  PlantillaHelperTest.crearEntidadValida();
	}
	
}
