package com.example.em_springapp.repository;

import com.example.em_springapp.model.Income;
import com.example.em_springapp.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface IncomeRepository extends JpaRepository<Income, Long> {
    List<Income> findAllByUserOrderByDateDesc(User user);
    List<Income> findAllByUserAndDateBetweenOrderByDateDesc(User user, LocalDate start, LocalDate end);
    Optional<Income> findByIdAndUser(Long id, User user);
    
    // Paginated methods
    Page<Income> findAllByUserOrderByDateDesc(User user, Pageable pageable);
    Page<Income> findAllByUserAndDateBetweenOrderByDateDesc(User user, LocalDate start, LocalDate end, Pageable pageable);
}
