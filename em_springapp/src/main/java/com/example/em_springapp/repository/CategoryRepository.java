package com.example.em_springapp.repository;

import com.example.em_springapp.model.Category;
import com.example.em_springapp.model.CategoryType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface CategoryRepository extends JpaRepository<Category, Long> {
    
    List<Category> findByTypeOrderByNameAsc(CategoryType type);
    
    List<Category> findByTypeAndStatusOrderByNameAsc(CategoryType type, Category.CategoryStatus status);
    
    List<Category> findByStatusOrderByNameAsc(Category.CategoryStatus status);
    
    List<Category> findAllByOrderByNameAsc();
    
    List<Category> findByCreatedByUserIdOrderByNameAsc(Long userId);
    
    Optional<Category> findByNameAndType(String name, CategoryType type);
    
    @Query("SELECT c FROM Category c WHERE c.status = 'ACTIVE' AND (c.isSystemDefault = true OR c.createdByUserId = :userId) ORDER BY c.name ASC")
    List<Category> findActiveCategoriesForUser(@Param("userId") Long userId);
    
    @Query("SELECT c FROM Category c WHERE c.type = :type AND c.status = 'ACTIVE' AND (c.isSystemDefault = true OR c.createdByUserId = :userId) ORDER BY c.name ASC")
    List<Category> findActiveCategoriesByTypeForUser(@Param("type") CategoryType type, @Param("userId") Long userId);
    
    @Query("SELECT COUNT(c) FROM Category c WHERE c.createdByUserId = :userId AND c.status = 'ACTIVE'")
    Long countActiveUserCategories(@Param("userId") Long userId);
    
    @Query("SELECT c FROM Category c WHERE c.name ILIKE %:searchTerm% AND c.status = 'ACTIVE' ORDER BY c.name ASC")
    List<Category> searchCategoriesByName(@Param("searchTerm") String searchTerm);
    
    // Paginated methods
    Page<Category> findByTypeOrderByNameAsc(CategoryType type, Pageable pageable);
    Page<Category> findByTypeAndStatusOrderByNameAsc(CategoryType type, Category.CategoryStatus status, Pageable pageable);
    Page<Category> findByStatusOrderByNameAsc(Category.CategoryStatus status, Pageable pageable);
    Page<Category> findAllByOrderByNameAsc(Pageable pageable);
    Page<Category> findByCreatedByUserIdOrderByNameAsc(Long userId, Pageable pageable);
    
    @Query("SELECT c FROM Category c WHERE c.status = 'ACTIVE' AND (c.isSystemDefault = true OR c.createdByUserId = :userId) ORDER BY c.name ASC")
    Page<Category> findActiveCategoriesForUser(@Param("userId") Long userId, Pageable pageable);
    
    @Query("SELECT c FROM Category c WHERE c.type = :type AND c.status = 'ACTIVE' AND (c.isSystemDefault = true OR c.createdByUserId = :userId) ORDER BY c.name ASC")
    Page<Category> findActiveCategoriesByTypeForUser(@Param("type") CategoryType type, @Param("userId") Long userId, Pageable pageable);
    
    @Query("SELECT c FROM Category c WHERE c.name ILIKE %:searchTerm% AND c.status = 'ACTIVE' ORDER BY c.name ASC")
    Page<Category> searchCategoriesByName(@Param("searchTerm") String searchTerm, Pageable pageable);
}

