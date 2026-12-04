package ar.task.scheduler.services.test;

import ar.task.scheduler.models.Usuario;
import ar.task.scheduler.models.helpers.UsuarioHelperTest;
import ar.task.scheduler.services.CRUDService;

//TODO Probar los tests de servicios.
public class UsuarioServiceTest extends BaseServiceTest<Usuario, CRUDService<Usuario>>{

	@Override
	protected Usuario crearEntidadValida() {
		return UsuarioHelperTest.crearUserValido();
	}

}
