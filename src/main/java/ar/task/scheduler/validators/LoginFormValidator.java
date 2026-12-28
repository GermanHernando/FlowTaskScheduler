package ar.task.scheduler.validators;

import org.springframework.stereotype.Component;
import org.springframework.validation.Errors;

import ar.task.scheduler.exceptions.MultipleUsersFoundException;
import ar.task.scheduler.forms.LoginForm;
import ar.task.scheduler.models.UserArtifact;

@Component
public class LoginFormValidator extends AuthArtifactFormValidator<LoginForm>{

	
	@Override
	public boolean supports(Class<?> clazz) {
		return LoginForm.class.equals(clazz);
	}

	
	
	@Override
	public void validate(Object target, Errors errors) {
		LoginForm form = (LoginForm)target;
		validateEmail(form, errors);
		validatePassword(form, errors);
		
		try {
			 UserArtifact existente = this.service.buscarUsuario(form.getEmail(),null);
		        if (existente == null) {
		            errors.rejectValue("email", "email.not.exists");
		        }
		    } catch (MultipleUsersFoundException e) {
		        errors.rejectValue("email", "email.duplicado", e.getMessage());
		    }
		
		
	}

}
