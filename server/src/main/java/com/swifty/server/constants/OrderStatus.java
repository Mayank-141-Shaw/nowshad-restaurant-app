package com.swifty.server.constants;

public enum OrderStatus {
	PLACED("Order placed"), 
	PREPARING("Order preparing"),
	PREDELIVERY("Order ready for pickup"),
	DELIVERING("Order delivering"),
	DELIVERED("Order delivered successfully"),
	CANCELLED("Order cancelled"),
	MARKEDFORREFUND("Order marked for refund"),
	REFUNDED("Order refunded");
	
	private String label;
	
	OrderStatus(String label) {
		this.label = label;
	}
	
	public String getLabel() {
		return this.label;
	}
}
