package com.swifty.server.model;

import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;

public abstract class User {
	
	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private Long id;
	
	
	private String firstName;
	private String lastName;
	private String email;
	private String phone;
	private String password;
	
}
