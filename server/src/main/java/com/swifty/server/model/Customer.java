package com.swifty.server.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "user_customer")
public class Customer extends User{
	
	public Customer() {
		super();
	}
	
}
