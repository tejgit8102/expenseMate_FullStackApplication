package com.example.em_springapp.service;

import com.example.em_springapp.model.Category;
import com.example.em_springapp.model.CategoryType;
import com.example.em_springapp.model.User;
import com.example.em_springapp.repository.CategoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
@Transactional
public class CategoryService {

    private final CategoryRepository categoryRepository;

    public Category createCategory(Category category) {
        // Check if category with same name and type already exists
        Optional<Category> existingCategory = categoryRepository.findByNameAndType(category.getName(), category.getType());
        if (existingCategory.isPresent()) {
            throw new RuntimeException("Category with this name and type already exists");
        }
        
        // Set default color if not provided
        if (category.getColor() == null || category.getColor().isEmpty()) {
            category.setColor("#667eea"); // Default color
        }
        
        return categoryRepository.save(category);
    }

    public List<Category> getAllActiveCategories() {
        return categoryRepository.findByStatusOrderByNameAsc(Category.CategoryStatus.ACTIVE);
    }

    public List<Category> getCategoriesByType(CategoryType type) {
        return categoryRepository.findByTypeAndStatusOrderByNameAsc(type, Category.CategoryStatus.ACTIVE);
    }

    public List<Category> getAllCategories() {
        return categoryRepository.findAllByOrderByNameAsc();
    }

    public List<Category> getUserCategories(User user) {
        return categoryRepository.findByCreatedByUserIdOrderByNameAsc(user.getId());
    }

    public Optional<Category> getCategoryById(Long id) {
        return categoryRepository.findById(id);
    }

    public Optional<Category> updateCategory(Long id, Category category, User user) {
        return categoryRepository.findById(id)
                .map(existingCategory -> {
                    // Check if user can modify this category
                    if (!existingCategory.getIsSystemDefault() && 
                        !existingCategory.getCreatedByUserId().equals(user.getId())) {
                        throw new RuntimeException("You can only modify categories you created");
                    }
                    
                    existingCategory.setName(category.getName());
                    existingCategory.setDescription(category.getDescription());
                    existingCategory.setColor(category.getColor());
                    return categoryRepository.save(existingCategory);
                });
    }

    public boolean deleteCategory(Long id, User user) {
        Optional<Category> category = categoryRepository.findById(id);
        if (category.isPresent()) {
            Category cat = category.get();
            
            // Check if user can delete this category
            if (cat.getIsSystemDefault()) {
                throw new RuntimeException("Cannot delete system default categories");
            }
            
            if (!cat.getCreatedByUserId().equals(user.getId())) {
                throw new RuntimeException("You can only delete categories you created");
            }
            
            // Soft delete by setting status to DELETED
            cat.setStatus(Category.CategoryStatus.DELETED);
            categoryRepository.save(cat);
            return true;
        }
        return false;
    }

    public Optional<Category> activateCategory(Long id, User user) {
        return categoryRepository.findById(id)
                .map(category -> {
                    if (!category.getCreatedByUserId().equals(user.getId())) {
                        throw new RuntimeException("You can only modify categories you created");
                    }
                    category.setStatus(Category.CategoryStatus.ACTIVE);
                    return categoryRepository.save(category);
                });
    }

    public Optional<Category> deactivateCategory(Long id, User user) {
        return categoryRepository.findById(id)
                .map(category -> {
                    if (!category.getCreatedByUserId().equals(user.getId())) {
                        throw new RuntimeException("You can only modify categories you created");
                    }
                    category.setStatus(Category.CategoryStatus.INACTIVE);
                    return categoryRepository.save(category);
                });
    }

    public void initializeDefaultCategories() {
        // Initialize default expense categories
        createDefaultCategory("Food & Dining", CategoryType.EXPENSE, "🍽️", "#FF6B6B");
        createDefaultCategory("Transportation", CategoryType.EXPENSE, "🚗", "#4ECDC4");
        createDefaultCategory("Shopping", CategoryType.EXPENSE, "🛍️", "#45B7D1");
        createDefaultCategory("Entertainment", CategoryType.EXPENSE, "🎬", "#96CEB4");
        createDefaultCategory("Bills & Utilities", CategoryType.EXPENSE, "💡", "#FFEAA7");
        createDefaultCategory("Healthcare", CategoryType.EXPENSE, "🏥", "#DDA0DD");
        createDefaultCategory("Education", CategoryType.EXPENSE, "📚", "#98D8C8");
        createDefaultCategory("Travel", CategoryType.EXPENSE, "✈️", "#F7DC6F");
        
        // Initialize default income categories
        createDefaultCategory("Salary", CategoryType.INCOME, "💰", "#2ECC71");
        createDefaultCategory("Freelance", CategoryType.INCOME, "💼", "#3498DB");
        createDefaultCategory("Investment", CategoryType.INCOME, "📈", "#E74C3C");
        createDefaultCategory("Bonus", CategoryType.INCOME, "🎁", "#F39C12");
        createDefaultCategory("Other", CategoryType.INCOME, "💵", "#95A5A6");
    }

    private void createDefaultCategory(String name, CategoryType type, String emoji, String color) {
        if (!categoryRepository.findByNameAndType(name, type).isPresent()) {
            Category category = Category.builder()
                    .name(name)
                    .type(type)
                    .description("Default " + type.name().toLowerCase() + " category")
                    .color(color)
                    .isSystemDefault(true)
                    .status(Category.CategoryStatus.ACTIVE)
                    .build();
            categoryRepository.save(category);
        }
    }
}
