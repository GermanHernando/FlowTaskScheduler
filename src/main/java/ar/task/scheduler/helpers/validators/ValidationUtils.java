package ar.task.scheduler.helpers.validators;

public class ValidationUtils {
	
	public static boolean esIdValido(Long id) {
		return id!=null && id.longValue()>0;
	}

}
