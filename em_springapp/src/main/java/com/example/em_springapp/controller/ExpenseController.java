package com.example.em_springapp.controller;

import com.example.em_springapp.dto.PaginationResponse;
import com.example.em_springapp.model.Expense;
import com.example.em_springapp.model.User;
import com.example.em_springapp.service.ExpenseService;
import com.example.em_springapp.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/api/expenses")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class ExpenseController {

    private final ExpenseService expenseService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<Expense> addExpense(@RequestBody Expense expense, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        expense.setUser(currentUser);
        return ResponseEntity.ok(expenseService.addExpense(expense));
    }

    @GetMapping
    public ResponseEntity<List<Expense>> getExpenses(Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return ResponseEntity.ok(expenseService.getUserExpenses(currentUser));
    }

    @GetMapping("/between")
    public ResponseEntity<List<Expense>> getExpensesBetween(
            @RequestParam String start,
            @RequestParam String end,
            Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return ResponseEntity.ok(
                expenseService.getExpensesBetween(currentUser, LocalDate.parse(start), LocalDate.parse(end))
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<Expense> getExpenseById(@PathVariable Long id, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return expenseService.getExpenseById(id, currentUser)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Expense> updateExpense(@PathVariable Long id, @RequestBody Expense expense, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        expense.setUser(currentUser);
        return expenseService.updateExpense(id, expense, currentUser)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteExpense(@PathVariable Long id, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        if (expenseService.deleteExpense(id, currentUser)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/category/{categoryId}")
    public ResponseEntity<List<Expense>> getExpensesByCategory(@PathVariable Long categoryId, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return ResponseEntity.ok(expenseService.getExpensesByCategory(currentUser, categoryId));
    }

    @GetMapping("/stats/monthly")
    public ResponseEntity<?> getMonthlyStats(Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return ResponseEntity.ok(expenseService.getMonthlyStats(currentUser));
    }

    // Paginated endpoints
    @GetMapping("/paginated")
    public ResponseEntity<PaginationResponse<Expense>> getExpensesPaginated(
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "date") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(expenseService.getUserExpensesPaginated(currentUser, pageable));
    }

    @GetMapping("/between/paginated")
    public ResponseEntity<PaginationResponse<Expense>> getExpensesBetweenPaginated(
            @RequestParam String start,
            @RequestParam String end,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "date") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(expenseService.getExpensesBetweenPaginated(
            currentUser, LocalDate.parse(start), LocalDate.parse(end), pageable));
    }

    @GetMapping("/category/{categoryId}/paginated")
    public ResponseEntity<PaginationResponse<Expense>> getExpensesByCategoryPaginated(
            @PathVariable Long categoryId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "date") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(expenseService.getExpensesByCategoryPaginated(currentUser, categoryId, pageable));
    }

    @GetMapping("/date-range/paginated")
    public ResponseEntity<PaginationResponse<Expense>> getExpensesByDateRangePaginated(
            @RequestParam String startDate,
            @RequestParam String endDate,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @RequestParam(defaultValue = "date") String sortBy,
            @RequestParam(defaultValue = "desc") String sortDir,
            Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        Sort sort = sortDir.equalsIgnoreCase("desc") ? 
            Sort.by(sortBy).descending() : Sort.by(sortBy).ascending();
        Pageable pageable = PageRequest.of(page, size, sort);
        return ResponseEntity.ok(expenseService.getExpensesByDateRangePaginated(
            currentUser, LocalDate.parse(startDate), LocalDate.parse(endDate), pageable));
    }
}

