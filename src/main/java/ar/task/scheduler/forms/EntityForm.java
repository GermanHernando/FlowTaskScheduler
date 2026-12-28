package ar.task.scheduler.forms;

import ar.task.scheduler.helpers.validators.ValidationUtils;

public abstract class EntityForm {
	
	private Long id;

	public Long getId() {
		return id;
	}

	public void setId(Long id) {
		this.id = id;
	}
	
	public boolean esCreacion() {
		return !ValidationUtils.esIdValido(this.id);
	}
	
	

}
