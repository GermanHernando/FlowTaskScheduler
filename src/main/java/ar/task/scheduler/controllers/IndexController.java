package ar.task.scheduler.controllers;

import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class IndexController extends BaseController{

	public static final String INDEX_URL = "/index";
	
	@GetMapping(value=INDEX_URL)
	public String index() {
		return "index";
	}
	
}
