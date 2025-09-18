package com.example.em_springapp.service;

import com.example.em_springapp.model.Income;
import com.example.em_springapp.model.User;
import com.example.em_springapp.repository.IncomeRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class IncomeService {

    private final IncomeRepository incomeRepository;

    public Income addIncome(Income income) {
        return incomeRepository.save(income);
    }

    public List<Income> getUserIncomes(User user) {
        return incomeRepository.findAllByUserOrderByDateDesc(user);
    }

    public List<Income> getIncomesBetween(User user, LocalDate start, LocalDate end) {
        return incomeRepository.findAllByUserAndDateBetweenOrderByDateDesc(user, start, end);
    }

    public Optional<Income> getIncomeById(Long id, User user) {
        return incomeRepository.findByIdAndUser(id, user);
    }

    public Optional<Income> updateIncome(Long id, Income income, User user) {
        return incomeRepository.findByIdAndUser(id, user)
                .map(existingIncome -> {
                    existingIncome.setAmount(income.getAmount());
                    existingIncome.setDescription(income.getDescription());
                    existingIncome.setDate(income.getDate());
                    existingIncome.setSource(income.getSource());
                    return incomeRepository.save(existingIncome);
                });
    }

    public boolean deleteIncome(Long id, User user) {
        Optional<Income> income = incomeRepository.findByIdAndUser(id, user);
        if (income.isPresent()) {
            incomeRepository.deleteById(id);
            return true;
        }
        return false;
    }

    public Map<String, Object> getMonthlyStats(User user) {
        LocalDate startOfMonth = LocalDate.now().withDayOfMonth(1);
        LocalDate endOfMonth = LocalDate.now();
        
        List<Income> monthlyIncomes = getIncomesBetween(user, startOfMonth, endOfMonth);
        
        double totalAmount = monthlyIncomes.stream()
                .mapToDouble(income -> income.getAmount().doubleValue())
                .sum();
        
        long incomeCount = monthlyIncomes.size();
        
        return Map.of(
            "totalAmount", totalAmount,
            "incomeCount", incomeCount,
            "averageAmount", incomeCount > 0 ? totalAmount / incomeCount : 0.0
        );
    }
}

