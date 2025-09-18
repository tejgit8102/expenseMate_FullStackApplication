package com.example.em_springapp.repository;

import com.example.em_springapp.model.Budget;
import com.example.em_springapp.model.Category;
import com.example.em_springapp.model.User;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface BudgetRepository extends JpaRepository<Budget, Long> {
    
    List<Budget> findAllByUserOrderByYearDescMonthDesc(User user);
    
    List<Budget> findByUserAndYearAndMonthOrderByCategoryName(User user, Integer year, Integer month);
    
    Optional<Budget> findByIdAndUser(Long id, User user);
    
    Optional<Budget> findByUserAndCategoryAndYearAndMonth(User user, Category category, Integer year, Integer month);
    
    List<Budget> findByUserAndStatus(User user, Budget.BudgetStatus status);
    
    @Query("SELECT b FROM Budget b WHERE b.user = :user AND b.year = :year AND b.month = :month AND b.status = 'ACTIVE'")
    List<Budget> findActiveBudgetsForMonth(@Param("user") User user, @Param("year") Integer year, @Param("month") Integer month);
    
    @Query("SELECT b FROM Budget b WHERE b.user = :user AND b.status = 'EXCEEDED'")
    List<Budget> findExceededBudgets(@Param("user") User user);
    
    @Query("SELECT COUNT(b) FROM Budget b WHERE b.user = :user AND b.year = :year AND b.month = :month")
    Long countBudgetsForMonth(@Param("user") User user, @Param("year") Integer year, @Param("month") Integer month);
    
    @Query("SELECT SUM(b.monthlyLimit) FROM Budget b WHERE b.user = :user AND b.year = :year AND b.month = :month")
    java.math.BigDecimal getTotalBudgetForMonth(@Param("user") User user, @Param("year") Integer year, @Param("month") Integer month);
    
    @Query("SELECT SUM(b.spentAmount) FROM Budget b WHERE b.user = :user AND b.year = :year AND b.month = :month")
    java.math.BigDecimal getTotalSpentForMonth(@Param("user") User user, @Param("year") Integer year, @Param("month") Integer month);
    
    // Paginated methods
    Page<Budget> findAllByUserOrderByYearDescMonthDesc(User user, Pageable pageable);
    Page<Budget> findByUserAndYearAndMonthOrderByCategoryName(User user, Integer year, Integer month, Pageable pageable);
    Page<Budget> findByUserAndStatus(User user, Budget.BudgetStatus status, Pageable pageable);
    
    @Query("SELECT b FROM Budget b WHERE b.user = :user AND b.year = :year AND b.month = :month AND b.status = 'ACTIVE'")
    Page<Budget> findActiveBudgetsForMonth(@Param("user") User user, @Param("year") Integer year, @Param("month") Integer month, Pageable pageable);
    
    @Query("SELECT b FROM Budget b WHERE b.user = :user AND b.status = 'EXCEEDED'")
    Page<Budget> findExceededBudgets(@Param("user") User user, Pageable pageable);
}

