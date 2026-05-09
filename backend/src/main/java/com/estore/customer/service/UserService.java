package com.estore.customer.service;

import com.estore.customer.entity.User;
import com.estore.customer.repository.UserRepository;
import com.estore.shopping.entity.Cart;
import com.estore.shopping.repository.CartRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final CartRepository cartRepository;

    public User register(User user) {
        if (userRepository.existsByEmail(user.getEmail()))
            throw new RuntimeException("Email already exists");
        User saved = userRepository.save(user);
        Cart cart = new Cart();
        cart.setUser(saved);
        cartRepository.save(cart);
        return saved;
    }

    public User login(String email, String password) {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new RuntimeException("User not found"));
        if (!user.getPassword().equals(password))
            throw new RuntimeException("Invalid password");
        return user;
    }

    public List<User> getAll() { return userRepository.findAll(); }
    public Optional<User> getById(Long id) { return userRepository.findById(id); }
}