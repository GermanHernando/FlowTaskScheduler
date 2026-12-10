package ar.task.scheduler.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

import ar.task.scheduler.forms.LoginForm;

@Controller
public class LoginController extends BaseController{

	public static final String LOGIN_URL = "/login";
	public static final String INICIAR_SESION_URL = "/iniciarSesion";
	
	@GetMapping(LOGIN_URL)
	public String login(Model model) {
		model.addAttribute(FORM_ATRIBUTTE, new LoginForm());
		return "login";
	}
	
	@PostMapping(value= INICIAR_SESION_URL)
	public String iniciarSesion(@ModelAttribute(FORM_ATRIBUTTE) LoginForm formulario) {
		formulario.getEmail();
		formulario.getPassword();
		return redirect("/");
	}
	
	
	
}
