package com.estore.config;

import com.estore.catalog.entity.Category;
import com.estore.catalog.entity.Product;
import com.estore.catalog.entity.Review;
import com.estore.catalog.repository.CategoryRepository;
import com.estore.catalog.repository.ProductRepository;
import com.estore.catalog.repository.ReviewRepository;
import com.estore.customer.entity.User;
import com.estore.customer.service.UserService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataInitializer implements CommandLineRunner {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;
    private final UserService userService;
    private final ReviewRepository reviewRepository;

    @Override
    public void run(String... args) {

        if (categoryRepository.count() > 0) return;

        // Categories
        Category men = new Category();
        men.setName("Men");
        men.setDescription("Men's clothing");
        Category savedMen = categoryRepository.save(men);

        Category women = new Category();
        women.setName("Women");
        women.setDescription("Women's clothing");
        Category savedWomen = categoryRepository.save(women);

        Category kids = new Category();
        kids.setName("Kids");
        kids.setDescription("Kids' clothing");
        Category savedKids = categoryRepository.save(kids);

        // Products
       // Products
        Product p1 = new Product(); p1.setName("Men's T-Shirt"); p1.setReference("REF-001"); p1.setDescription("Classic cotton t-shirt"); p1.setPrice(29.99); p1.setStock(50); p1.setImageUrl("https://via.placeholder.com/200"); p1.setCategory(savedMen);
        productRepository.save(p1);

        Product p2 = new Product(); p2.setName("Men's Jeans"); p2.setReference("REF-002"); p2.setDescription("Slim fit jeans"); p2.setPrice(59.99); p2.setStock(30); p2.setImageUrl("https://via.placeholder.com/200"); p2.setCategory(savedMen);
        productRepository.save(p2);

        Product p3 = new Product(); p3.setName("Women's Dress"); p3.setReference("REF-003"); p3.setDescription("Floral summer dress"); p3.setPrice(49.99); p3.setStock(40); p3.setImageUrl("https://via.placeholder.com/200"); p3.setCategory(savedWomen);
        productRepository.save(p3);

        Product p4 = new Product(); p4.setName("Women's Blouse"); p4.setReference("REF-004"); p4.setDescription("Silk blouse"); p4.setPrice(39.99); p4.setStock(25); p4.setImageUrl("https://via.placeholder.com/200"); p4.setCategory(savedWomen);
        productRepository.save(p4);

        Product p5 = new Product(); p5.setName("Kids' Jacket"); p5.setReference("REF-005"); p5.setDescription("Warm winter jacket"); p5.setPrice(34.99); p5.setStock(20); p5.setImageUrl("https://via.placeholder.com/200"); p5.setCategory(savedKids);
        productRepository.save(p5);

        Product p6 = new Product(); p6.setName("Kids' Sneakers"); p6.setReference("REF-006"); p6.setDescription("Colorful sneakers"); p6.setPrice(24.99); p6.setStock(35); p6.setImageUrl("https://via.placeholder.com/200"); p6.setCategory(savedKids);
        productRepository.save(p6);

        // Users
        User admin = new User();
        admin.setEmail("admin@estore.com");
        admin.setPassword("ADMIN123");
        admin.setFirstName("Admin");
        admin.setLastName("Store");
        admin.setRole(User.Role.ADMIN);
        userService.register(admin);

        User user = new User();
        user.setEmail("user@estore.com");
        user.setPassword("USER123");
        user.setFirstName("John");
        user.setLastName("Doe");
        user.setRole(User.Role.USER);
        userService.register(user);

        // Reviews (MongoDB)
        Review rev1 = new Review();
        rev1.setProductId(1L);
        rev1.setUserId(2L);
        rev1.setAuthorName("John Doe");  // ← Changed from userName to authorName
        rev1.setRating(5);
        rev1.setComment("Great t-shirt!");
        reviewRepository.save(rev1);

        Review rev2 = new Review();
        rev2.setProductId(2L);
        rev2.setUserId(2L);
        rev2.setAuthorName("John Doe");  // ← Changed from userName to authorName
        rev2.setRating(4);
        rev2.setComment("Good quality jeans");
        reviewRepository.save(rev2);
    }
}