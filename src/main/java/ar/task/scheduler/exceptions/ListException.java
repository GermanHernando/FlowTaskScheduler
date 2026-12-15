package ar.task.scheduler.exceptions;

public abstract class ListException extends RuntimeException {

	//TODO Reveer acerca del número de versión
	private static final long serialVersionUID = 1L;

	public ListException(String message) {
		super(message);
	}
	
}
