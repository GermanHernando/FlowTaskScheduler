package ar.task.scheduler.validators;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.Errors;
import org.springframework.validation.Validator;

import ar.task.scheduler.exceptions.QuantityCharactersException;
import ar.task.scheduler.exceptions.UserEmailException;
import ar.task.scheduler.exceptions.UserPasswordException;
import ar.task.scheduler.forms.AuthForm;
import ar.task.scheduler.models.validators.UserArtifactValidator;
import ar.task.scheduler.services.UserAdminArtifactService;

public abstract class AuthArtifactFormValidator<T extends AuthForm> implements Validator{

	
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
	
}
