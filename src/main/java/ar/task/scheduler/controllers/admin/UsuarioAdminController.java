package ar.task.scheduler.controllers.admin;

import java.util.List;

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
import org.springframework.web.bind.annotation.PutMapping;

import ar.task.scheduler.controllers.BaseController;
import ar.task.scheduler.forms.UsuarioForm;
import ar.task.scheduler.models.UserArtifact;
import ar.task.scheduler.models.Usuario;
import ar.task.scheduler.services.UserAdminArtifactService;
import ar.task.scheduler.services.UsuarioService;
import ar.task.scheduler.validators.UsuarioFormValidator;

@Controller
public class UsuarioAdminController extends BaseController{

	private static final String LIST_USERS_URL = "/admin/user/list";
	private static final String EDIT_USERS_URL = "/admin/user/edit";
	private static final String SAVE_USERS_URL = "/admin/user/save";
	
	private static final String LIST_EDIT_USERS_VIEW = "/admin/users/formUsersList";
	private static final String FORM_ADD_USERS_VIEW = "/admin/users/formUsersAdd";
	
	
	@Autowired
	private UserAdminArtifactService artifactUserService;
	
	@Autowired
	private UsuarioService userService; 
	
	@Autowired
	private UsuarioFormValidator validator;
	
	@InitBinder(value = FORM_ATRIBUTTE)
	void initFormValidator(WebDataBinder binder) {
		binder.addValidators(this.validator);
	}
	
	
	@GetMapping(value = LIST_USERS_URL)
	public String initUsersList(Model model) {
		List<UserArtifact> users = this.artifactUserService.listAll();
		model.addAttribute(LIST_ATRIBUTTE,users);
		return LIST_EDIT_USERS_VIEW;
	}
	
	@PutMapping(value = EDIT_USERS_URL)
	public String editUser(Model model) {
		model.addAttribute(FORM_ATRIBUTTE, new UsuarioForm());
		
		return LIST_EDIT_USERS_VIEW;
	}
	
	@PostMapping(value = SAVE_USERS_URL )
	public String addUser(@Validated @ModelAttribute(FORM_ATRIBUTTE) UsuarioForm form, BindingResult results) {
		String url = LIST_USERS_URL ;
		if(results.hasErrors()) {
			url = FORM_ADD_USERS_VIEW;
		}else {//TODO Dependiendo del form.rol guarda como user o admin (hacer en clase UserAdminArtifactService)
			this.userService.guardar(new Usuario(form.getEmail(),form.getPassword(),form.getNombre(),form.getApellido()));
		}
		
		return url;
	}
	

	
	
	
}
