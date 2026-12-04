package ar.task.scheduler.services.test;

import ar.task.scheduler.models.Administrador;
import ar.task.scheduler.models.helpers.AdministradorHelperTest;
import ar.task.scheduler.services.CRUDService;

public class AdministradorServiceTest extends BaseServiceTest<Administrador, CRUDService<Administrador>>{

	@Override
	protected Administrador crearEntidadValida() {
		return AdministradorHelperTest.crearUserValido();
	}

}
