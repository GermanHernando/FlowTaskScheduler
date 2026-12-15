package ar.task.scheduler.forms;

import ar.task.scheduler.models.validators.UserArtifactValidator;

public abstract class AuthForm {

	private String email;
	private String password;
	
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
	
	public int getEmailMinLenght() {
		return UserArtifactValidator.MIN_TAMANIO_EMAIL;
	}
	
	public int getEmailMaxLenght() {
		return UserArtifactValidator.MAX_TAMANIO_EMAIL;
	}
	
	public int getPasswordMinLenght() {
		return UserArtifactValidator.MIN_TAMANIO_CONTRASENIA;
	}
	
	public int getPasswordMaxLenght() {
		return UserArtifactValidator.MAX_TAMANIO_CONTRASENIA;
	}
	
}
