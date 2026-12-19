package ar.task.scheduler.services;

import ar.task.scheduler.models.Usuario;

public interface UsuarioService extends UserArtifactService<Usuario>{

	public void registrar(String email, String password, String nombre, String apellido);
	
	
}
