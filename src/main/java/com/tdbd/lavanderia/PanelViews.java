package com.tdbd.lavanderia;

import org.springframework.context.annotation.Configuration;
import org.springframework.web.servlet.config.annotation.ViewControllerRegistry;
import org.springframework.web.servlet.config.annotation.WebMvcConfigurer;

@Configuration(proxyBeanMethods = false)
class PanelViews implements WebMvcConfigurer {

	@Override
	public void addViewControllers(ViewControllerRegistry registry) {
		registry.addViewController("/").setViewName("resumen");
		registry.addViewController("/resumen").setViewName("resumen");
		registry.addViewController("/servicios").setViewName("servicios");
		registry.addViewController("/maquinas").setViewName("maquinas");
		registry.addViewController("/pagos").setViewName("pagos");
		registry.addViewController("/clientes").setViewName("clientes");
		registry.addViewController("/empleados").setViewName("empleados");
	}
}
