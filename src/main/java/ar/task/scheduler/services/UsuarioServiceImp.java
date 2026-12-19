package ar.task.scheduler.services;

import org.springframework.stereotype.Service;

import ar.task.scheduler.models.Usuario;

@Service
public  class UsuarioServiceImp extends UserArtifactServiceImp<Usuario> implements UsuarioService{

	@Override
	public void registrar(String email, String password, String nombre, String apellido) {
		Usuario user = new Usuario(email, password, nombre, apellido);
		repository().save(user);
	}
	

	



}
