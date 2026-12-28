package ar.task.scheduler.services;

import java.util.List;
import java.util.stream.Stream;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import ar.task.scheduler.enums.Permiso;
import ar.task.scheduler.forms.UsuarioForm;
import ar.task.scheduler.models.Administrador;
import ar.task.scheduler.models.UserArtifact;
import ar.task.scheduler.models.Usuario;

@Service
public class UserAdminArtifactServiceImp implements UserAdminArtifactService{

	@Autowired
	private UsuarioService userService;
	@Autowired
	private AdministradorService adminService;
	
	
	public UserArtifact buscarUsuario(String email,Long id) {
		UserArtifact existe = userService.obtener(email,id);
		if(existe==null) {
			existe = adminService.obtener(email,id);
		}
		return existe;
	}
	
	public List<UserArtifact> listAll() {
		return Stream.concat(userService.listAll().stream(),adminService.listAll().stream()).toList();
	}
	
	public void save(String email, String password, String nombre, String apellido, Permiso permiso) {
			boolean tienePermiso = permiso.equals(Permiso.ADMINISTRADOR);
			if(tienePermiso) {
				this.adminService.guardar(new Administrador(email,password,nombre,apellido));
			}else {
				this.userService.guardar(new Usuario(email,password,nombre,apellido));
			}
	}

	@Override
	public UsuarioForm prepareEntity(Long id) {
		UsuarioForm form = this.adminService.prepararEntidad(id);
		if(!form.tieneDatos()) {
			form = this.userService.prepararEntidad(id);
		}
		
		return form;
	}



	@Override
	public void actualizar(UsuarioForm form) {
		boolean seActualizo = this.userService.actualizarUsuario(form);
		if(!seActualizo) {
			this.adminService.actualizarUsuario(form);
		}
		
	}
	
	
	
	
	
}
