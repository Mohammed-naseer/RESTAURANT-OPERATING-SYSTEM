package auth

import (
	"errors"
	"time"

	"github.com/golang-jwt/jwt/v5"
	"github.com/zaikajung/rms-backend/internal/models"
	"golang.org/x/crypto/bcrypt"
)

type JWTClaims struct {
	UserID         string      `json:"userId"`
	Email          string      `json:"email"`
	Role           models.Role `json:"role"`
	RestaurantID   *string     `json:"restaurantId,omitempty"`
	RestaurantName string      `json:"restaurantName,omitempty"`
	BranchID       *string     `json:"branchId,omitempty"`
	jwt.RegisteredClaims
}

func HashPassword(password string) (string, error) {
	bytes, err := bcrypt.GenerateFromPassword([]byte(password), 12)
	return string(bytes), err
}

func CheckPasswordHash(password, hash string) bool {
	err := bcrypt.CompareHashAndPassword([]byte(hash), []byte(password))
	return err == nil
}

func GenerateAccessToken(user *models.User, secret string, duration time.Duration) (string, error) {
	claims := JWTClaims{
		UserID:         user.ID.Hex(),
		Email:          user.Email,
		Role:           user.Role,
		RestaurantID:   user.RestaurantID,
		RestaurantName: user.RestaurantName,
		BranchID:       user.BranchID,
		RegisteredClaims: jwt.RegisteredClaims{
			ExpiresAt: jwt.NewNumericDate(time.Now().Add(duration)),
			IssuedAt:  jwt.NewNumericDate(time.Now()),
			Issuer:    "zaika-jung-rms-auth",
		},
	}

	token := jwt.NewWithClaims(jwt.SigningMethodHS256, claims)
	return token.SignedString([]byte(secret))
}

func ValidateAccessToken(tokenString string, secret string) (*JWTClaims, error) {
	token, err := jwt.ParseWithClaims(tokenString, &JWTClaims{}, func(token *jwt.Token) (interface{}, error) {
		if _, ok := token.Method.(*jwt.SigningMethodHMAC); !ok {
			return nil, errors.New("unexpected signing method")
		}
		return []byte(secret), nil
	})

	if err != nil {
		return nil, err
	}

	if claims, ok := token.Claims.(*JWTClaims); ok && token.Valid {
		return claims, nil
	}

	return nil, errors.New("invalid token")
}
