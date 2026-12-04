package ar.task.scheduler.services.test;

import static org.junit.jupiter.api.Assertions.assertNotNull;
import static org.junit.jupiter.api.Assertions.assertNull;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.test.context.ActiveProfiles;

import ar.task.scheduler.App;
import ar.task.scheduler.models.Persistible;
import ar.task.scheduler.services.CRUDService;
import jakarta.transaction.Transactional;

@SpringBootTest(classes = App.class)
@ActiveProfiles(value = "test")
@Transactional
public abstract class BaseServiceTest<T extends Persistible, S extends CRUDService<T>> {

	@Autowired
	private S servicio;

	@Test
	public void testGuardarEntidadExitosamente() {
		T entidad = crearEntidadValida();
		this.servicio.guardar(entidad);
		assertNotNull(entidad.getId());
	}

	@Test
	public void testEliminarEntidadExitosamente() {
		T entidad = crearEntidadValida();
		this.servicio.guardar(entidad);
		Long id = entidad.getId();
		assertNotNull(id);
		this.servicio.eliminar(entidad);
		assertNull(this.servicio.buscarPorId(id));
	}

	protected abstract T crearEntidadValida();

}
