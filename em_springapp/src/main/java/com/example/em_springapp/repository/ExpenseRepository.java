package com.example.em_springapp.repository;

import com.example.em_springapp.model.Expense;
import com.example.em_springapp.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface ExpenseRepository extends JpaRepository<Expense, Long> {
    List<Expense> findAllByUserOrderByDateDesc(User user);
    List<Expense> findAllByUserAndDateBetweenOrderByDateDesc(User user, LocalDate start, LocalDate end);
    List<Expense> findAllByUserAndCategoryNameOrderByDateDesc(User user, String categoryName);
    List<Expense> findAllByUserAndCategoryIdOrderByDateDesc(User user, Long categoryId);
    Optional<Expense> findByIdAndUser(Long id, User user);
    
    @Query("SELECT e FROM Expense e WHERE e.user = :user AND e.date >= :startDate AND e.date <= :endDate ORDER BY e.date DESC")
    List<Expense> findExpensesByUserAndDateRange(@Param("user") User user, 
                                                @Param("startDate") LocalDate startDate, 
                                                @Param("endDate") LocalDate endDate);
    
    // Paginated methods
    Page<Expense> findAllByUserOrderByDateDesc(User user, Pageable pageable);
    Page<Expense> findAllByUserAndDateBetweenOrderByDateDesc(User user, LocalDate start, LocalDate end, Pageable pageable);
    Page<Expense> findAllByUserAndCategoryNameOrderByDateDesc(User user, String categoryName, Pageable pageable);
    Page<Expense> findAllByUserAndCategoryIdOrderByDateDesc(User user, Long categoryId, Pageable pageable);
    
    @Query("SELECT e FROM Expense e WHERE e.user = :user AND e.date >= :startDate AND e.date <= :endDate ORDER BY e.date DESC")
    Page<Expense> findExpensesByUserAndDateRange(@Param("user") User user, 
                                                @Param("startDate") LocalDate startDate, 
                                                @Param("endDate") LocalDate endDate, 
                                                Pageable pageable);
}

