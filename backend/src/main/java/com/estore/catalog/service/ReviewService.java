package com.estore.catalog.service;

import com.estore.catalog.entity.Review;
import com.estore.catalog.repository.ReviewRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReviewService {
    private final ReviewRepository reviewRepository;

    public Review add(Review review) { return reviewRepository.save(review); }

    public List<Review> getByProduct(Long productId) {
        return reviewRepository.findByProductId(productId);
    }
}