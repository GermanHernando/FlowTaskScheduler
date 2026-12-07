package ar.task.scheduler.services.test;

import ar.task.scheduler.models.Usuario;
import ar.task.scheduler.models.helpers.UsuarioHelperTest;
import ar.task.scheduler.services.CRUDService;


public class UsuarioServiceTest extends BaseServiceTest<Usuario, CRUDService<Usuario>>{

	@Override
	protected Usuario crearEntidadValida() {
		return UsuarioHelperTest.crearUserValido();
	}

}
