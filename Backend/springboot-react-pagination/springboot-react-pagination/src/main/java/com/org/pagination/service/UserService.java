package com.org.pagination.service;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;

import com.org.pagination.entity.Users;
import com.org.pagination.repository.UserRepository;

@Service
public class UserService {

	
	private final UserRepository userRepository;
	
	public UserService(UserRepository userRepository)
	{
		this.userRepository = userRepository;
	}
	
	public Page<Users> getUsers(PageRequest pageRequest)
	{
		return userRepository.findAll(pageRequest);
	}
}
