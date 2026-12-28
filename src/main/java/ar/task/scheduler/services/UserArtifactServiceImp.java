package ar.task.scheduler.services;

import java.util.List;
import java.util.Optional;

import ar.task.scheduler.exceptions.ExistingAddException;
import ar.task.scheduler.exceptions.MultipleUsersFoundException;
import ar.task.scheduler.exceptions.UnexistingRemoveException;
import ar.task.scheduler.forms.UsuarioForm;
import ar.task.scheduler.helpers.validators.ValidationUtils;
import ar.task.scheduler.models.UserArtifact;
import ar.task.scheduler.repositories.UserArtifactRepository;

public abstract class UserArtifactServiceImp<T extends UserArtifact> extends CRUDServiceImp<T, UserArtifactRepository<T>>
		implements UserArtifactService<T> {

	
	@Override
	public void guardar(T user) {
		T p = this.obtener(user.getEmail(),user.getId());
		if (p != null) {
			throw new ExistingAddException();
		}
		this.repository().save(user);
	}

	@Override
	public void eliminar(T user) {
		T p = this.obtener(user.getEmail(),user.getId());
		if (p == null) {
			throw new UnexistingRemoveException();
		}
		this.repository().delete(user);
	}

	
	public T obtener(String email,Long id) {
		List<T>usuarios= this.repository().findByEmailAndIdNot(email,id);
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

	public UsuarioForm prepararEntidad(Long id) {
		UsuarioForm form = new UsuarioForm();
		if(ValidationUtils.esIdValido(id)) {
			Optional<T>user = this.repository().findById(id);
			if(user!=null) {
				user.get().copiarDatosAForm(form);
			}
		}
		
		return form;
	}
	
	public boolean actualizarUsuario(UsuarioForm form) {
		boolean actualizado = false;
		Optional<T>user = this.repository().findById(form.getId());
		if(user.isPresent()) {
			T usuario = user.get();
			
			user.get().actualizarDatosDesdeForm(form);
			guardar(usuario);
			actualizado = true;
		}
		return actualizado;
	}

}
