package ar.task.scheduler.repositories;

import java.util.List;

import org.springframework.data.repository.NoRepositoryBean;

import ar.task.scheduler.models.UserArtifact;

@NoRepositoryBean
public interface UserArtifactRepository <T extends UserArtifact> extends BaseRepository<T>{

	public T findByEmail (String email);
	public List<T>findByEmailAndIdNot (String email, Long id);
	
	
}
