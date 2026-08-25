package com.swifty.server.constants;

public enum MenuCategory {
	BREAD("Roti and Bread");
	
	private String label;
	
	MenuCategory(String label) {
		this.label = label;
	}
	
	public String getLabel() {
		return this.label;
	}
}
