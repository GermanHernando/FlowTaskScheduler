package ar.task.scheduler.validators;

import org.springframework.stereotype.Component;
import org.springframework.validation.Errors;

import ar.task.scheduler.forms.RegistracionForm;

@Component
public class RegistroFormsValidator extends UserArtifactFormValidator<RegistracionForm>{

	
	
	@Override
	public boolean supports(Class<?> clazz) {
		return RegistracionForm.class.equals(clazz);
	}

	@Override
	public void validate(Object target, Errors errors) {
		RegistracionForm form = (RegistracionForm)target;
		validateEmail(form, errors);
		validatePassword(form, errors);
		validateNameAndSurname(form,errors);
		validateExistingUser(form, errors);
		
	}

	
	
	
}
