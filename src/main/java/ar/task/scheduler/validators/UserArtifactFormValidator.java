package ar.task.scheduler.validators;

import org.springframework.validation.Errors;

import ar.task.scheduler.exceptions.MultipleUsersFoundException;
import ar.task.scheduler.exceptions.QuantityCharactersException;
import ar.task.scheduler.forms.UserArtifactForm;
import ar.task.scheduler.models.UserArtifact;
import ar.task.scheduler.models.validators.UserArtifactValidator;

public abstract class UserArtifactFormValidator <T extends UserArtifactForm>extends AuthArtifactFormValidator<T> {

	
	protected void validateNameAndSurname(T form, Errors errors) {
		try {
			UserArtifactValidator.nombreValidator(form.getNombre());
		} catch (QuantityCharactersException e) {
			errors.rejectValue("nombre", e.getMessage());
		} catch (IllegalArgumentException e) {
			errors.rejectValue("nombre", e.getMessage());
		}
		
		try {
			UserArtifactValidator.apellidoValidator(form.getApellido());
		} catch (QuantityCharactersException e) {
			errors.rejectValue("apellido", e.getMessage());
		} catch (IllegalArgumentException e) {
			errors.rejectValue("apellido", e.getMessage());
		}
		
	}
	
	protected void validateExistingUser(T form, Errors errors) {
		try {
			 UserArtifact existente = this.service.buscarUsuario(form.getEmail());
		        if (existente != null) {//Si encuentra uno en vez de 2, agrego el error en este if porque no llega al catch
		            errors.rejectValue("email", "email.multiple.found");
		        }
		    } catch (MultipleUsersFoundException e) {
		        errors.rejectValue("email", "email.duplicado", e.getMessage());
		    }
		
	}

}
