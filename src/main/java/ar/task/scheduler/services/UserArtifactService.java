package ar.task.scheduler.services;

import java.util.List;

import ar.task.scheduler.models.UserArtifact;

public interface UserArtifactService <T extends UserArtifact> extends CRUDService<T> {

	public T buscarPorEmail(String email);
	public T obtener(String email);
	public List<T> listAll();
	
	
}
