package com.swifty.server.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.swifty.server.model.Admin;

@Repository
public interface AdminRepository extends JpaRepository<Admin, Long>{

}
