package com.makime.monitor.repository;

import com.makime.monitor.entity.APIEndpoint;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface APIEndpointRepository extends JpaRepository<APIEndpoint, Integer> {

    APIEndpoint findById(int id);
}
