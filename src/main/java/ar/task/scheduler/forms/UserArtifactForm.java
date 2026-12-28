package ar.task.scheduler.forms;

import ar.task.scheduler.enums.Permiso;
import ar.task.scheduler.models.validators.UserArtifactValidator;

public abstract class UserArtifactForm extends EntityForm {

	private String email;
	private String password;
	private String nombre;
	private String apellido;
	private Permiso permiso;

	public String getEmail() {
		return email;
	}

	public void setEmail(String email) {
		this.email = email;
	}

	public String getPassword() {
		return password;
	}

	public void setPassword(String password) {
		this.password = password;
	}

	public String getNombre() {
		return nombre;
	}

	public void setNombre(String nombre) {
		this.nombre = nombre;
	}

	public String getApellido() {
		return apellido;
	}

	public void setApellido(String apellido) {
		this.apellido = apellido;
	}

	public int getNickNameMinLenght() {
		return UserArtifactValidator.MIN_CANT_CHARACTER_NOMBRE_APELLIDO;
	}

	public int getNickNameMaxLenght() {
		return UserArtifactValidator.MAX_CANT_CHARACTER_NOMBRE_APELLIDO;
	}

	public Permiso getPermiso() {
		return permiso;
	}

	public void setPermiso(Permiso permiso) {
		this.permiso = permiso;
	}
	
	public boolean tieneDatos() {
		return this.email!=null && this.nombre!=null && this.apellido!=null && this.permiso!=null;
	}

}
