package com.example.em_springapp.controller;

import com.example.em_springapp.model.Income;
import com.example.em_springapp.model.User;
import com.example.em_springapp.service.IncomeService;
import com.example.em_springapp.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/incomes")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class IncomeController {

    private final IncomeService incomeService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<Income> addIncome(@RequestBody Income income, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        income.setUser(currentUser);
        return ResponseEntity.ok(incomeService.addIncome(income));
    }

    @GetMapping
    public ResponseEntity<List<Income>> getIncomes(Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return ResponseEntity.ok(incomeService.getUserIncomes(currentUser));
    }

    @GetMapping("/between")
    public ResponseEntity<List<Income>> getIncomesBetween(
            @RequestParam String start,
            @RequestParam String end,
            Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return ResponseEntity.ok(
                incomeService.getIncomesBetween(currentUser, LocalDate.parse(start), LocalDate.parse(end))
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Income> getIncomeById(@PathVariable Long id, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return incomeService.getIncomeById(id, currentUser)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Income> updateIncome(@PathVariable Long id, @RequestBody Income income, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        income.setUser(currentUser);
        return incomeService.updateIncome(id, income, currentUser)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteIncome(@PathVariable Long id, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        if (incomeService.deleteIncome(id, currentUser)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/stats/monthly")
    public ResponseEntity<?> getMonthlyStats(Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return ResponseEntity.ok(incomeService.getMonthlyStats(currentUser));
    }
}

