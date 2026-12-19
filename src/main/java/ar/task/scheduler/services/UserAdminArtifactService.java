package ar.task.scheduler.services;

import java.util.List;

import ar.task.scheduler.models.UserArtifact;

public interface UserAdminArtifactService {
	
	public UserArtifact buscarUsuario(String email);
	public List<UserArtifact> listAll();

}
