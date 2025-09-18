package com.example.em_springapp.controller;

import com.example.em_springapp.model.Category;
import com.example.em_springapp.model.CategoryType;
import com.example.em_springapp.model.User;
import com.example.em_springapp.service.CategoryService;
import com.example.em_springapp.service.UserService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/categories")
@RequiredArgsConstructor
@CrossOrigin(origins = "http://localhost:4200")
public class CategoryController {

    private final CategoryService categoryService;
    private final UserService userService;

    @PostMapping
    public ResponseEntity<Category> createCategory(@Valid @RequestBody Category category, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        category.setCreatedByUserId(currentUser.getId());
        return ResponseEntity.ok(categoryService.createCategory(category));
    }

    @GetMapping
    public ResponseEntity<List<Category>> getAllCategories() {
        return ResponseEntity.ok(categoryService.getAllActiveCategories());
    }

    @GetMapping("/type/{type}")
    public ResponseEntity<List<Category>> getCategoriesByType(@PathVariable CategoryType type) {
        return ResponseEntity.ok(categoryService.getCategoriesByType(type));
    }

    @GetMapping("/{id}")
    public ResponseEntity<Category> getCategoryById(@PathVariable Long id) {
        return categoryService.getCategoryById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PutMapping("/{id}")
    public ResponseEntity<Category> updateCategory(@PathVariable Long id, @Valid @RequestBody Category category, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return categoryService.updateCategory(id, category, currentUser)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteCategory(@PathVariable Long id, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        if (categoryService.deleteCategory(id, currentUser)) {
            return ResponseEntity.noContent().build();
        }
        return ResponseEntity.notFound().build();
    }

    @GetMapping("/user")
    public ResponseEntity<List<Category>> getUserCategories(Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return ResponseEntity.ok(categoryService.getUserCategories(currentUser));
    }

    @PostMapping("/{id}/activate")
    public ResponseEntity<Category> activateCategory(@PathVariable Long id, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return categoryService.activateCategory(id, currentUser)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/{id}/deactivate")
    public ResponseEntity<Category> deactivateCategory(@PathVariable Long id, Authentication authentication) {
        User currentUser = ((UserService.UserPrincipal) authentication.getPrincipal()).getUser();
        return categoryService.deactivateCategory(id, currentUser)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

