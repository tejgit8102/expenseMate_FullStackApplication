
package com.example.em_springapp.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import lombok.*;
import org.hibernate.annotations.CreationTimestamp;
import org.hibernate.annotations.UpdateTimestamp;

import java.math.BigDecimal;
import java.time.OffsetDateTime;

@Entity
@Table(name = "budgets", 
    uniqueConstraints = {
        @UniqueConstraint(columnNames = {"user_id", "category_id", "year", "month"})
    },
    indexes = {
        @Index(columnList = "user_id, year, month"),
        @Index(columnList = "category_id")
    }
)
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Budget {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    @NotNull(message = "User is required")
    private User user;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id")
    private Category category;

    @Size(max = 100, message = "Category name must not exceed 100 characters")
    @Column(length = 100)
    private String categoryName;

    @NotNull(message = "Monthly limit is required")
    @DecimalMin(value = "0.01", message = "Monthly limit must be greater than 0")
    @Digits(integer = 10, fraction = 2, message = "Monthly limit must have at most 10 integer digits and 2 decimal places")
    @Column(precision = 12, scale = 2, nullable = false)
    private BigDecimal monthlyLimit;

    @NotNull(message = "Year is required")
    @Min(value = 2020, message = "Year must be 2020 or later")
    @Max(value = 2100, message = "Year must be 2100 or earlier")
    @Column(nullable = false)
    private Integer year;

    @NotNull(message = "Month is required")
    @Min(value = 1, message = "Month must be between 1 and 12")
    @Max(value = 12, message = "Month must be between 1 and 12")
    @Column(nullable = false)
    private Integer month;

    @DecimalMin(value = "0.0", message = "Spent amount cannot be negative")
    @Digits(integer = 10, fraction = 2, message = "Spent amount must have at most 10 integer digits and 2 decimal places")
    @Column(precision = 12, scale = 2)
    @Builder.Default
    private BigDecimal spentAmount = BigDecimal.ZERO;

    @Enumerated(EnumType.STRING)
    @Builder.Default
    private BudgetStatus status = BudgetStatus.ACTIVE;

    @Size(max = 500, message = "Notes must not exceed 500 characters")
    @Column(length = 500)
    private String notes;

    @CreationTimestamp
    @Column(nullable = false, updatable = false)
    private OffsetDateTime createdAt;

    @UpdateTimestamp
    @Column(nullable = false)
    private OffsetDateTime updatedAt;

    public enum BudgetStatus {
        ACTIVE, INACTIVE, EXCEEDED
    }

    // Helper method to get percentage used
    public Double getPercentageUsed() {
        if (monthlyLimit == null || monthlyLimit.compareTo(BigDecimal.ZERO) == 0) {
            return 0.0;
        }
        return spentAmount.divide(monthlyLimit, 4, BigDecimal.ROUND_HALF_UP)
                .multiply(BigDecimal.valueOf(100))
                .doubleValue();
    }

    // Helper method to check if budget is exceeded
    public Boolean isExceeded() {
        return spentAmount.compareTo(monthlyLimit) > 0;
    }

    // Helper method to get remaining amount
    public BigDecimal getRemainingAmount() {
        return monthlyLimit.subtract(spentAmount);
    }
}

