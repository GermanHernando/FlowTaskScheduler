package ar.task.scheduler.controllers;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Controller;
import org.springframework.ui.Model;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.ModelAttribute;
import org.springframework.web.bind.annotation.PostMapping;

import ar.task.scheduler.forms.RegistracionForm;
import ar.task.scheduler.services.AdministradorService;

@Controller
public class RegistroUsersController extends BaseController{

	//Se registra el administrador se registra al abonar el servicio.
	//El administrador da de alta a los usuarios
	
	public static final String SIGN_UP_URL = "/signUp";
	public static final String REGISTRO_USERS_URL = "/registro";
	
	@Autowired
	private AdministradorService adminService;
	
	@GetMapping(value = SIGN_UP_URL)
	public String init(Model model) {
		model.addAttribute(FORM_ATRIBUTTE,new RegistracionForm());
		return "signUp";
	}
	
	@PostMapping(value=REGISTRO_USERS_URL)
	public String registracion(@ModelAttribute(FORM_ATRIBUTTE) RegistracionForm formulario) {
		this.adminService.registrar(formulario.getEmail(), formulario.getPassword(), formulario.getNombre(), formulario.getApellido());
		return redirect(LoginController.SIGN_IN_URL);
	}
	
	
	
}
