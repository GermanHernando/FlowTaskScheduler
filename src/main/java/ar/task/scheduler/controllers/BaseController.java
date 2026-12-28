package ar.task.scheduler.controllers;

public abstract class BaseController {
	
	protected static final String ID_PARAMETER= "id";
	protected static final String FORM_ATRIBUTTE = "form";
	protected static final String LIST_ATRIBUTTE = "list";
	
	protected String redirect(String path) {
		return "redirect:"+path;
	}
	
}
