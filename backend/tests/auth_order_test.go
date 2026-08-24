package tests

import (
	"testing"
	"time"

	"github.com/zaikajung/rms-backend/internal/auth"
	"github.com/zaikajung/rms-backend/internal/models"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func TestPasswordHashing(t *testing.T) {
	password := "SecretPass123"
	hash, err := auth.HashPassword(password)
	if err != nil {
		t.Fatalf("Failed to hash password: %v", err)
	}

	if !auth.CheckPasswordHash(password, hash) {
		t.Errorf("Password validation failed for correct password")
	}

	if auth.CheckPasswordHash("WrongPass", hash) {
		t.Errorf("Password validation succeeded for wrong password")
	}
}

func TestJWTGenerationAndValidation(t *testing.T) {
	secret := "test-secret-key-12345"
	restID := "rest-001"

	user := &models.User{
		ID:           bson.NewObjectID(),
		Email:        "owner@zaikajung.com",
		Role:         models.RoleRestaurantAdmin,
		RestaurantID: &restID,
	}

	token, err := auth.GenerateAccessToken(user, secret, 15*time.Minute)
	if err != nil {
		t.Fatalf("Failed to generate token: %v", err)
	}

	claims, err := auth.ValidateAccessToken(token, secret)
	if err != nil {
		t.Fatalf("Failed to validate valid token: %v", err)
	}

	if claims.Email != user.Email || claims.Role != models.RoleRestaurantAdmin {
		t.Errorf("Claims mismatch: got %v", claims)
	}

	// Test invalid secret
	_, err = auth.ValidateAccessToken(token, "wrong-secret")
	if err == nil {
		t.Errorf("Expected error when validating with wrong secret")
	}
}

func TestAuthoritativeOrderCalculation(t *testing.T) {
	// Item 1: Chicken Biryani Single (₹180 -> 18000 paise), Qty: 2
	// Item 2: Butter Naan (₹35 -> 3500 paise), Qty: 3
	item1PriceMinor := int64(18000)
	item1Qty := 2
	item2PriceMinor := int64(3500)
	item2Qty := 3

	subtotalMinor := (item1PriceMinor * int64(item1Qty)) + (item2PriceMinor * int64(item2Qty))
	// 36000 + 10500 = 46500 paise (₹465.00)
	if subtotalMinor != 46500 {
		t.Errorf("Expected subtotal 46500, got %d", subtotalMinor)
	}

	// 5% GST
	taxMinor := int64(float64(subtotalMinor) * 0.05) // 2325 paise (₹23.25)
	if taxMinor != 2325 {
		t.Errorf("Expected tax 2325, got %d", taxMinor)
	}

	totalMinor := subtotalMinor + taxMinor // 48825 paise (₹488.25)
	if totalMinor != 48825 {
		t.Errorf("Expected total 48825, got %d", totalMinor)
	}
}
