package com.estore.shopping.controller;

import com.estore.shopping.entity.Cart;
import com.estore.shopping.service.CartService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:4200")
@RequiredArgsConstructor
public class CartController {
    private final CartService cartService;

    @GetMapping("/{userId}")
    public Cart getCart(@PathVariable Long userId) {
        return cartService.getCart(userId);
    }

    @PostMapping("/add")
    public Cart addItem(@RequestBody Map<String, Long> body) {
        return cartService.addItem(
            body.get("userId"),
            body.get("productId"),
            body.get("quantity").intValue()
        );
    }

    @PutMapping("/update")
    public Cart updateQuantity(@RequestBody Map<String, Long> body) {
        return cartService.updateQuantity(
            body.get("itemId"),
            body.get("quantity").intValue()
        );
    }

    @DeleteMapping("/remove/{itemId}")
    public ResponseEntity<Void> removeItem(@PathVariable Long itemId) {
        cartService.removeItem(itemId);
        return ResponseEntity.noContent().build();
    }
}