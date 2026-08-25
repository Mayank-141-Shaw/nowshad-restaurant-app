package com.swifty.server.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "user_employee")
public class Employee extends User{
	public Employee() {
		super();
	}
}
