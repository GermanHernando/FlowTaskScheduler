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
import org.springframework.web.bind.annotation.RequestParam;

import ar.task.scheduler.controllers.BaseController;
import ar.task.scheduler.forms.UsuarioForm;
import ar.task.scheduler.models.UserArtifact;
import ar.task.scheduler.services.UserAdminArtifactService;
import ar.task.scheduler.validators.UsuarioFormValidator;

@Controller
public class UsuarioAdminController extends BaseController{

	private static final String LIST_USERS_URL = "/admin/user/list";
	private static final String EDIT_USERS_URL = "/admin/user/edit";
	private static final String SAVE_USERS_URL = "/admin/user/save";
	
	private static final String LIST_USERS_VIEW = "/admin/users/formUsersList";
	private static final String EDIT_USERS_VIEW = "/admin/users/formUsersEdit";
	private static final String SAVE_USERS_VIEW = "/admin/users/formUsersAdd";
	
	
	@Autowired
	private UserAdminArtifactService artifactUserService;
	
	@Autowired
	private UsuarioFormValidator validator;
	
	@InitBinder(value = FORM_ATRIBUTTE)
	void initFormValidator(WebDataBinder binder) {
		binder.addValidators(this.validator);
	}
	
	
	@GetMapping(value = LIST_USERS_URL)
	public String initList(Model model) {
		List<UserArtifact> users = this.artifactUserService.listAll();
		model.addAttribute(LIST_ATRIBUTTE,users);
		return LIST_USERS_VIEW;
	}
	
	@GetMapping(value = EDIT_USERS_URL)
	public String edit(Model model, @RequestParam(name = ID_PARAMETER, defaultValue = "-1")Long id) {
		UsuarioForm form = this.artifactUserService.prepareEntity(id);
		model.addAttribute(FORM_ATRIBUTTE, form);	
		return EDIT_USERS_VIEW;
	}
	
	
	
	@PostMapping(value = SAVE_USERS_URL )
	public String save(@Validated @ModelAttribute(FORM_ATRIBUTTE) UsuarioForm form, BindingResult results) {

		if(results.hasErrors()) {
			return form.esCreacion()?SAVE_USERS_VIEW:EDIT_USERS_VIEW;
		}else {
			if(form.esCreacion()) {
				this.artifactUserService.save(form.getEmail(),form.getPassword(),form.getNombre(),form.getApellido(),form.getPermiso());
			}else {
				this.artifactUserService.actualizar(form);
			}
		}
		return redirect(LIST_USERS_URL);
	}
	
	
	
	

	
	
	
	
}
