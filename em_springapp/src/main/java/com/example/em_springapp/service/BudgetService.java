package com.example.em_springapp.service;

import com.example.em_springapp.model.Budget;
import com.example.em_springapp.model.User;
import com.example.em_springapp.repository.BudgetRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class BudgetService {

    private final BudgetRepository budgetRepository;

    public Budget createBudget(Budget budget) {
        // Check if budget already exists for this user, category, year, and month
        Optional<Budget> existingBudget = budgetRepository.findByUserAndCategoryAndYearAndMonth(
                budget.getUser(), budget.getCategory(), budget.getYear(), budget.getMonth());
        
        if (existingBudget.isPresent()) {
            throw new RuntimeException("Budget already exists for this category and month");
        }
        
        return budgetRepository.save(budget);
    }

    public List<Budget> getUserBudgets(User user) {
        return budgetRepository.findAllByUserOrderByYearDescMonthDesc(user);
    }

    public List<Budget> getMonthlyBudgets(User user, Integer year, Integer month) {
        return budgetRepository.findByUserAndYearAndMonthOrderByCategoryName(user, year, month);
    }

    public Optional<Budget> getBudgetById(Long id, User user) {
        return budgetRepository.findByIdAndUser(id, user);
    }

    public Optional<Budget> updateBudget(Long id, Budget budget, User user) {
        return budgetRepository.findByIdAndUser(id, user)
                .map(existingBudget -> {
                    existingBudget.setCategory(budget.getCategory());
                    existingBudget.setCategoryName(budget.getCategoryName());
                    existingBudget.setMonthlyLimit(budget.getMonthlyLimit());
                    existingBudget.setYear(budget.getYear());
                    existingBudget.setMonth(budget.getMonth());
                    existingBudget.setNotes(budget.getNotes());
                    return budgetRepository.save(existingBudget);
                });
    }

    public boolean deleteBudget(Long id, User user) {
        Optional<Budget> budget = budgetRepository.findByIdAndUser(id, user);
        if (budget.isPresent()) {
            budgetRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public Optional<Budget> updateSpentAmount(Long id, User user) {
        return budgetRepository.findByIdAndUser(id, user)
                .map(budget -> {
                    // Calculate spent amount from expenses for this budget's category and month
                    BigDecimal spentAmount = calculateSpentAmount(user, budget);
                    budget.setSpentAmount(spentAmount);
                    
                    // Update status based on spent amount
                    if (spentAmount.compareTo(budget.getMonthlyLimit()) > 0) {
                        budget.setStatus(Budget.BudgetStatus.EXCEEDED);
                    } else {
                        budget.setStatus(Budget.BudgetStatus.ACTIVE);
                    }
                    
                    return budgetRepository.save(budget);
                });
    }

    public Map<String, Object> getBudgetStats(User user) {
        List<Budget> budgets = budgetRepository.findAllByUserOrderByYearDescMonthDesc(user);
        
        BigDecimal totalBudget = budgets.stream()
                .map(Budget::getMonthlyLimit)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        BigDecimal totalSpent = budgets.stream()
                .map(Budget::getSpentAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        
        long activeBudgets = budgets.stream()
                .filter(b -> b.getStatus() == Budget.BudgetStatus.ACTIVE)
                .count();
        
        long exceededBudgets = budgets.stream()
                .filter(b -> b.getStatus() == Budget.BudgetStatus.EXCEEDED)
                .count();
        
        return Map.of(
            "totalBudget", totalBudget,
            "totalSpent", totalSpent,
            "remaining", totalBudget.subtract(totalSpent),
            "activeBudgets", activeBudgets,
            "exceededBudgets", exceededBudgets,
            "totalBudgets", budgets.size()
        );
    }

    private BigDecimal calculateSpentAmount(User user, Budget budget) {
        // This would typically involve querying expenses for the specific category and month
        // For now, return the current spent amount
        return budget.getSpentAmount();
    }

    public void updateAllBudgetsSpentAmount(User user) {
        List<Budget> budgets = budgetRepository.findAllByUserOrderByYearDescMonthDesc(user);
        budgets.forEach(budget -> updateSpentAmount(budget.getId(), user));
    }
}
