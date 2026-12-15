package ar.task.scheduler.forms;

import ar.task.scheduler.models.validators.UserArtifactValidator;

public class RegistracionForm extends AuthForm {
	
	
	private String nombre;
	private String apellido;
	
	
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
	
	
	
	

}
