package ar.task.scheduler.exceptions;

public class MultipleUsersFoundException extends ListException {


	private static final long serialVersionUID = 927277865133112731L;
	private static final String MULTIPLE_USERS_EXCEPTIONS = "No se puede realizar el proceso con el correo %s";
	
	public MultipleUsersFoundException(String email) {
		super(String.format(MULTIPLE_USERS_EXCEPTIONS, email));
	}

}
