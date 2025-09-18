package com.example.em_springapp.service;

import com.example.em_springapp.dto.PaginationResponse;
import com.example.em_springapp.model.Expense;
import com.example.em_springapp.model.User;
import com.example.em_springapp.repository.ExpenseRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class ExpenseService {

    private final ExpenseRepository expenseRepository;

    public Expense addExpense(Expense expense) {
        return expenseRepository.save(expense);
    }

    public List<Expense> getUserExpenses(User user) {
        return expenseRepository.findAllByUserOrderByDateDesc(user);
    }

    public List<Expense> getExpensesBetween(User user, LocalDate start, LocalDate end) {
        return expenseRepository.findAllByUserAndDateBetweenOrderByDateDesc(user, start, end);
    }

    public Optional<Expense> getExpenseById(Long id, User user) {
        return expenseRepository.findByIdAndUser(id, user);
    }

    public Optional<Expense> updateExpense(Long id, Expense expense, User user) {
        return expenseRepository.findByIdAndUser(id, user)
                .map(existingExpense -> {
                    existingExpense.setAmount(expense.getAmount());
                    existingExpense.setDescription(expense.getDescription());
                    existingExpense.setDate(expense.getDate());
                    existingExpense.setCategory(expense.getCategory());
                    return expenseRepository.save(existingExpense);
                });
    }

    public boolean deleteExpense(Long id, User user) {
        Optional<Expense> expense = expenseRepository.findByIdAndUser(id, user);
        if (expense.isPresent()) {
            expenseRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public List<Expense> getExpensesByCategory(User user, Long categoryId) {
        return expenseRepository.findAllByUserAndCategoryIdOrderByDateDesc(user, categoryId);
    }

    public Map<String, Object> getMonthlyStats(User user) {
        LocalDate startOfMonth = LocalDate.now().withDayOfMonth(1);
        LocalDate endOfMonth = LocalDate.now();
        
        List<Expense> monthlyExpenses = getExpensesBetween(user, startOfMonth, endOfMonth);
        
        double totalAmount = monthlyExpenses.stream()
                .mapToDouble(expense -> expense.getAmount().doubleValue())
                .sum();
        
        long expenseCount = monthlyExpenses.size();
        
        return Map.of(
            "totalAmount", totalAmount,
            "expenseCount", expenseCount,
            "averageAmount", expenseCount > 0 ? totalAmount / expenseCount : 0.0
        );
    }

    // Paginated methods
    public PaginationResponse<Expense> getUserExpensesPaginated(User user, Pageable pageable) {
        Page<Expense> page = expenseRepository.findAllByUserOrderByDateDesc(user, pageable);
        return PaginationResponse.of(page);
    }

    public PaginationResponse<Expense> getExpensesBetweenPaginated(User user, LocalDate start, LocalDate end, Pageable pageable) {
        Page<Expense> page = expenseRepository.findAllByUserAndDateBetweenOrderByDateDesc(user, start, end, pageable);
        return PaginationResponse.of(page);
    }

    public PaginationResponse<Expense> getExpensesByCategoryPaginated(User user, Long categoryId, Pageable pageable) {
        Page<Expense> page = expenseRepository.findAllByUserAndCategoryIdOrderByDateDesc(user, categoryId, pageable);
        return PaginationResponse.of(page);
    }

    public PaginationResponse<Expense> getExpensesByDateRangePaginated(User user, LocalDate startDate, LocalDate endDate, Pageable pageable) {
        Page<Expense> page = expenseRepository.findExpensesByUserAndDateRange(user, startDate, endDate, pageable);
        return PaginationResponse.of(page);
    }
}

