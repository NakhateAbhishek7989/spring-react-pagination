package com.org.pagination.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@Entity
@Data
@Getter
@Setter
public class Users {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private long id;
	
	private String fname;
	
	private String lname;
	
	@Column(unique = true, nullable = false)
	private String email;
		
	private String mobile;
	
	private String Country;
	
	private String city;
	
	private String state;
	
	private String pincode;
	
	private String image_path;
	
	private String role;
	
	private Boolean is_active;
	
	
}
