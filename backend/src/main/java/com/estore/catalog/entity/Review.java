package com.estore.catalog.entity;

import lombok.*;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDateTime;

@Document(collection = "reviews")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Review {
    @Id
    private String id;
    private Long productId;
    private Long userId;
    private String authorName;
    private Integer rating;
    private String comment;
    private LocalDateTime date = LocalDateTime.now();
}