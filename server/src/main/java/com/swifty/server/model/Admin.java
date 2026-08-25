package com.swifty.server.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "user_admin")
public class Admin extends User{
	public Admin() {
		super();
	}
}
