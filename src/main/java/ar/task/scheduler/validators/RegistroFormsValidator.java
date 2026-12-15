package ar.task.scheduler.validators;

import org.springframework.stereotype.Component;
import org.springframework.validation.Errors;

import ar.task.scheduler.exceptions.MultipleUsersFoundException;
import ar.task.scheduler.exceptions.QuantityCharactersException;
import ar.task.scheduler.forms.RegistracionForm;
import ar.task.scheduler.models.UserArtifact;
import ar.task.scheduler.models.validators.UserArtifactValidator;

@Component
public class RegistroFormsValidator extends AuthArtifactForm<RegistracionForm>{

	
	
	@Override
	public boolean supports(Class<?> clazz) {
		return RegistracionForm.class.equals(clazz);
	}

	@Override
	public void validate(Object target, Errors errors) {
		RegistracionForm form = (RegistracionForm)target;
		validateUserAndPassword(form, errors);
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
		
		try {
			 UserArtifact existente = this.userService.buscarPorEmail(form.getEmail());
		        if (existente == null) {
		            existente = this.adminService.buscarPorEmail(form.getEmail());
		        }
		        if (existente != null) {//Si encuentra uno en vez de 2, agrego el error en este if porque no llega al catch
		            errors.rejectValue("email", "email.multiple.found");
		        }
		    } catch (MultipleUsersFoundException e) {
		        errors.rejectValue("email", "email.duplicado", e.getMessage());
		    }
		
		
	}

	
	
	
}
