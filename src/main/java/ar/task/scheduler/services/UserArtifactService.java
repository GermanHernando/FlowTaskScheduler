package ar.task.scheduler.services;

import java.util.List;

import ar.task.scheduler.forms.UsuarioForm;
import ar.task.scheduler.models.UserArtifact;

public interface UserArtifactService <T extends UserArtifact> extends CRUDService<T> {

	public T obtener(String email,Long id);
	public List<T> listAll();
	public UsuarioForm prepararEntidad(Long id);
	public boolean actualizarUsuario(UsuarioForm form);
	
	
}
