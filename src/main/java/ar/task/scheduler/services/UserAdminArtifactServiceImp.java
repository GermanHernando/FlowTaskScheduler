package ar.task.scheduler.services;

import java.util.List;
import java.util.stream.Stream;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import ar.task.scheduler.models.UserArtifact;

@Service
public class UserAdminArtifactServiceImp implements UserAdminArtifactService{

	@Autowired
	private UsuarioService userService;
	@Autowired
	private AdministradorService adminService;
	
	
	public UserArtifact buscarUsuario(String email) {
		UserArtifact existe = userService.obtener(email);
		if(existe==null) {
			existe = adminService.obtener(email);
		}
		return existe;
	}
	
	public List<UserArtifact> listAll() {
		return Stream.concat(userService.listAll().stream(),adminService.listAll().stream()).toList();
	}
	
	
	
	
	
}
