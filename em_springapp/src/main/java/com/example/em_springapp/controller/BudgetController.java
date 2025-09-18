package com.example.em_springapp.controller;

import com.example.em_springapp.model.Budget;
import com.example.em_springapp.model.User;
import com.example.em_springapp.service.BudgetService;
import com.example.em_springapp.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/budgets")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class BudgetController {

    private final BudgetService budgetService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<Budget> createBudget(@Valid @RequestBody Budget budget, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        budget.setUser(currentUser);
        return ResponseEntity.ok(budgetService.createBudget(budget));
    }

    @GetMapping
    public ResponseEntity<List<Budget>> getUserBudgets(Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return ResponseEntity.ok(budgetService.getUserBudgets(currentUser));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Budget> getBudgetById(@PathVariable Long id, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return budgetService.getBudgetById(id, currentUser)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Budget> updateBudget(@PathVariable Long id, @Valid @RequestBody Budget budget, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        budget.setUser(currentUser);
        return budgetService.updateBudget(id, budget, currentUser)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBudget(@PathVariable Long id, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        if (budgetService.deleteBudget(id, currentUser)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/monthly/{year}/{month}")
    public ResponseEntity<List<Budget>> getMonthlyBudgets(@PathVariable Integer year, @PathVariable Integer month, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return ResponseEntity.ok(budgetService.getMonthlyBudgets(currentUser, year, month));
    }

    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getBudgetStats(Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return ResponseEntity.ok(budgetService.getBudgetStats(currentUser));
    }

    @PostMapping("/{id}/update-spent")
    public ResponseEntity<Budget> updateSpentAmount(@PathVariable Long id, @RequestBody Map<String, Object> request, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return budgetService.updateSpentAmount(id, currentUser)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
