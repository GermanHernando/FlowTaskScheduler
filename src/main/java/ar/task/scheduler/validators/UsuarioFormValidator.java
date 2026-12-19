package ar.task.scheduler.validators;

import org.springframework.stereotype.Component;
import org.springframework.validation.Errors;

import ar.task.scheduler.forms.UsuarioForm;

@Component
public class UsuarioFormValidator extends UserArtifactFormValidator<UsuarioForm> {

	@Override
	public boolean supports(Class<?> clazz) {
		return UsuarioFormValidator.class.equals(clazz);
	}

	@Override
	public void validate(Object target, Errors errors) {
		UsuarioForm form = (UsuarioForm)target;
		validateEmail(form, errors);
		validatePassword(form, errors);
		validateNameAndSurname(form,errors);
		validateExistingUser(form, errors);
	
		
	}
	
	
	
	
	

}
