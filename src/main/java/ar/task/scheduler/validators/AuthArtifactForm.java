package ar.task.scheduler.validators;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.validation.Errors;
import org.springframework.validation.Validator;

import ar.task.scheduler.exceptions.QuantityCharactersException;
import ar.task.scheduler.exceptions.UserEmailException;
import ar.task.scheduler.exceptions.UserPasswordException;
import ar.task.scheduler.forms.AuthForm;
import ar.task.scheduler.models.validators.UserArtifactValidator;
import ar.task.scheduler.services.AdministradorService;
import ar.task.scheduler.services.UsuarioService;

public abstract class AuthArtifactForm<T extends AuthForm> implements Validator{

	//TODO Re veer porque no estoy aprovechando generics
		@Autowired
		protected UsuarioService userService;
		@Autowired
		protected AdministradorService adminService;
		
//		private Class<T> formClass;
//		
//		protected AuthArtifactForm(Class<T> formClass) {
//			this.formClass = formClass;
//		}
//	
//		@Override
//		public boolean supports(Class<?> clazz) {
//			return this.formClass.equals(clazz);
//		}

		protected void validateUserAndPassword(T form, Errors errors) {
			try {
				UserArtifactValidator.emailValidator(form.getEmail());
			} catch (QuantityCharactersException e) {
				errors.rejectValue("email", e.getMessage());
			} catch (UserEmailException e) {
				errors.rejectValue("email", e.getMessage());
			}

			try {
				UserArtifactValidator.contraseniaValidator(form.getPassword());
			} catch (QuantityCharactersException e) {
				errors.rejectValue("password", e.getMessage());
			} catch (UserPasswordException e) {
				errors.rejectValue("password", e.getMessage());
			}
			
		}
	
}
