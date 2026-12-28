package ar.task.scheduler.validators;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.Errors;
import org.springframework.validation.Validator;

import ar.task.scheduler.exceptions.MultipleUsersFoundException;
import ar.task.scheduler.exceptions.QuantityCharactersException;
import ar.task.scheduler.exceptions.UserEmailException;
import ar.task.scheduler.exceptions.UserPasswordException;
import ar.task.scheduler.forms.UserArtifactForm;
import ar.task.scheduler.models.UserArtifact;
import ar.task.scheduler.models.validators.UserArtifactValidator;
import ar.task.scheduler.services.UserAdminArtifactService;

public abstract class UserArtifactFormValidator <T extends UserArtifactForm> implements Validator {

	@Autowired
	protected UserAdminArtifactService service;
	
	
	protected void validateEmail(T form, Errors errors) {
		try {
			UserArtifactValidator.emailValidator(form.getEmail());
		} catch (QuantityCharactersException e) {
			errors.rejectValue("email", e.getMessage());
		} catch (UserEmailException e) {
			errors.rejectValue("email", e.getMessage());
		}

		
	}

	protected void validatePassword(T form, Errors errors) {
		try {
			UserArtifactValidator.contraseniaValidator(form.getPassword());
		} catch (QuantityCharactersException e) {
			errors.rejectValue("password", e.getMessage());
		} catch (UserPasswordException e) {
			errors.rejectValue("password", e.getMessage());
		}
	}
	
	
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
			 UserArtifact existente = this.service.buscarUsuario(form.getEmail(),form.getId());
		        if (existente != null) {//Si encuentra uno en vez de 2, agrego el error en este if porque no llega al catch
		            errors.rejectValue("email", "email.multiple.found");
		        }
		    } catch (MultipleUsersFoundException e) {
		        errors.rejectValue("email", "email.duplicado", e.getMessage());
		    }
		
	}

}
