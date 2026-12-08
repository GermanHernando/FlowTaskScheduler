package ar.task.scheduler.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class RegistroUsersController {

	public static final String REGISTRO_USERS_URL = "/registro";
	
	@GetMapping(value = REGISTRO_USERS_URL)
	public String registro() {
		return "signUp";
	}
	
}
