package ar.task.scheduler.services;

import java.util.List;

import ar.task.scheduler.exceptions.ExistingAddException;
import ar.task.scheduler.exceptions.MultipleUsersFoundException;
import ar.task.scheduler.exceptions.UnexistingRemoveException;
import ar.task.scheduler.models.UserArtifact;
import ar.task.scheduler.repositories.UserArtifactRepository;

public abstract class UserArtifactServiceImp<T extends UserArtifact> extends CRUDServiceImp<T, UserArtifactRepository<T>>
		implements UserArtifactService<T> {

	
	@Override
	public T buscarPorEmail(String email) {
		return repository().findByEmail(email);
	}

	@Override
	public void guardar(T user) {
		T p = this.buscarPorEmail(user.getEmail());
		if (p != null) {
			throw new ExistingAddException();
		}
		this.repository().save(user);
	}

	@Override
	public void eliminar(T user) {
		T p = this.buscarPorEmail(user.getEmail());
		if (p == null) {
			throw new UnexistingRemoveException();
		}
		this.repository().delete(user);
	}

	
	public T obtener(String email) {
		List<T>usuarios= this.repository().findAllByEmail(email);
		T encontrado = null;
		if(usuarios!=null && !usuarios.isEmpty()) {
			if(usuarios.size()==1) {
				encontrado=usuarios.get(0);
			}else {
				throw new MultipleUsersFoundException(email);
			}
		}
		
		return encontrado;
	}
	
	
	public List<T> listAll() {
		return this.repository().findAll();
	}

	

}
