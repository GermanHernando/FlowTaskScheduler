package ar.task.scheduler.services;

import ar.task.scheduler.models.Administrador;

public interface AdministradorService extends UserArtifactService<Administrador>{

	public void registrar(String email, String password, String nombre, String apellido);
	
}
