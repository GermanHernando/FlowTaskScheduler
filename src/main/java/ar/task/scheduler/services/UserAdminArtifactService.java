package ar.task.scheduler.services;

import java.util.List;

import ar.task.scheduler.enums.Permiso;
import ar.task.scheduler.forms.UsuarioForm;
import ar.task.scheduler.models.UserArtifact;

public interface UserAdminArtifactService {
	
	public UserArtifact buscarUsuario(String email,Long id);
	public List<UserArtifact> listAll();
	public void save(String email, String password, String nombre, String apellido, Permiso permiso);
	public UsuarioForm prepareEntity(Long id);
	public void actualizar(UsuarioForm form);

}
