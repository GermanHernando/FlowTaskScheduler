package ar.task.scheduler.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.validation.BindingResult;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.WebDataBinder;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.InitBinder;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

import ar.task.scheduler.forms.LoginForm;
import ar.task.scheduler.validators.LoginFormValidator;

@Controller
public class LoginController extends BaseController{

	//TODO Re veer porque BaseController podría manejar el validator del form con Generics
	public static final String SIGN_IN_URL = "/signIn";
	public static final String LOGIN_URL = "/login";
	
	@Autowired
	private LoginFormValidator validator;
	
	
	@InitBinder(value = FORM_ATRIBUTTE)
	void initFormValidator(WebDataBinder binder) {
		binder.addValidators(this.validator);
	}
	
	@GetMapping(SIGN_IN_URL)
	public String login(Model model) {
		model.addAttribute(FORM_ATRIBUTTE, new LoginForm());
		return "signIn";
	}
	
	@PostMapping(value= LOGIN_URL)
	public String iniciarSesion(@Validated @ModelAttribute(FORM_ATRIBUTTE) LoginForm formulario, BindingResult results) {
		String url = redirect("/");
		if(results.hasErrors()) {
			url = "signIn";
		}
		
		return url;
	}
	
	
	
}
