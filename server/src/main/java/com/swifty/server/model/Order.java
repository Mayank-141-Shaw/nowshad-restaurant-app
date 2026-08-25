package com.swifty.server.model;

import java.time.LocalDateTime;
import java.util.List;

import com.swifty.server.constants.OrderStatus;

import jakarta.persistence.EnumType;
import jakarta.persistence.Enumerated;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;

public class Order {

	@Id
	@GeneratedValue(strategy = GenerationType.UUID)
	private String id;
	
	@ManyToOne
	@JoinColumn(name = "customer_id", nullable = false)
	private Customer customer;
	
	@Enumerated(EnumType.STRING)
	private OrderStatus status;
	
	private double totalAmount = 0d;
	
	private String deliveryAddress;
	
	private LocalDateTime orderPlacedAt;
	
	@OneToMany(fetch = FetchType.EAGER)
	private List<OrderItem> orderItems;
}
