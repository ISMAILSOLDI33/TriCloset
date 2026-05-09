package com.estore.catalog.service;

import com.estore.catalog.entity.Product;
import com.estore.catalog.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ProductService {
    private final ProductRepository productRepository;

    public List<Product> getAll() { return productRepository.findAll(); }

    public Product getById(Long id) {
        return productRepository.findById(id)
            .orElseThrow(() -> new RuntimeException("Product not found"));
    }

    public List<Product> getByCategory(Long categoryId) {
        return productRepository.findByCategoryId(categoryId);
    }

    public List<Product> search(String keyword) {
        return productRepository.findByNameContainingIgnoreCase(keyword);
    }

    public Product save(Product product) { return productRepository.save(product); }

    public Product update(Long id, Product updated) {
        Product product = getById(id);
        product.setName(updated.getName());
        product.setPrice(updated.getPrice());
        product.setStock(updated.getStock());
        product.setDescription(updated.getDescription());
        product.setImageUrl(updated.getImageUrl());
        product.setCategory(updated.getCategory());
        return productRepository.save(product);
    }

    public void delete(Long id) { productRepository.deleteById(id); }
}