package com.makime.monitor.repository;

import com.makime.monitor.entity.HistoricResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface HistoricResultRepository extends JpaRepository<HistoricResult, Long> {
}
