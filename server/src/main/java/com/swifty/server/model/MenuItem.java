package com.swifty.server.model;

import com.swifty.server.constants.MenuCategory;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "menu_item")
public class MenuItem {
	
	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private String id;
	
	private String title;
	private double price;
	private String description;
	
	@Enumerated(EnumType.STRING)
	private MenuCategory category;
	
	@Column(name = "is_veg")
	private boolean isVeg = true;
}
