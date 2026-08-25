package com.swifty.server.model;

import java.util.Map;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.swifty.server.constants.OrderStatus;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "order_item")
public class OrderItem {
	
	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private String id;
	
	@ManyToOne
	@JoinColumn(name = "order_id", nullable = false)
	private Order order;
	
	@ManyToOne
	@JoinColumn(name = "menu_item_id", nullable = false)
	private MenuItem item;
	
	@Column(nullable = false)
	private Integer quantity = 1;
	
	private double price = 0d;
	
	private Map<String, String> customizations;
}
