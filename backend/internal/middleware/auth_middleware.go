package middleware

import (
	"net/http"
	"strings"

	"github.com/gin-gonic/gin"
	"github.com/zaikajung/rms-backend/internal/auth"
	"github.com/zaikajung/rms-backend/internal/config"
	"github.com/zaikajung/rms-backend/internal/models"
	"github.com/zaikajung/rms-backend/pkg/response"
)

const (
	CtxUserKey         = "auth_user"
	CtxRestaurantIDKey = "restaurant_id"
	CtxRoleKey         = "user_role"
)

func RequireAuth(cfg *config.Config) gin.HandlerFunc {
	return func(c *gin.Context) {
		authHeader := c.GetHeader("Authorization")
		if authHeader == "" {
			response.Error(c, http.StatusUnauthorized, "UNAUTHORIZED", "Authorization token required")
			c.Abort()
			return
		}

		parts := strings.Split(authHeader, " ")
		if len(parts) != 2 || parts[0] != "Bearer" {
			response.Error(c, http.StatusUnauthorized, "INVALID_TOKEN_FORMAT", "Authorization header must be Bearer <token>")
			c.Abort()
			return
		}

		claims, err := auth.ValidateAccessToken(parts[1], cfg.JWTAccessSecret)
		if err != nil {
			response.Error(c, http.StatusUnauthorized, "INVALID_OR_EXPIRED_TOKEN", "Session expired or token invalid")
			c.Abort()
			return
		}

		c.Set(CtxUserKey, claims)
		c.Set(CtxRoleKey, claims.Role)
		if claims.RestaurantID != nil {
			c.Set(CtxRestaurantIDKey, *claims.RestaurantID)
		}

		c.Next()
	}
}

func RequireRole(allowedRoles ...models.Role) gin.HandlerFunc {
	return func(c *gin.Context) {
		val, exists := c.Get(CtxRoleKey)
		if !exists {
			response.Error(c, http.StatusUnauthorized, "UNAUTHORIZED", "Authentication required")
			c.Abort()
			return
		}

		userRole := val.(models.Role)
		for _, role := range allowedRoles {
			if userRole == role {
				c.Next()
				return
			}
		}

		response.Error(c, http.StatusForbidden, "FORBIDDEN", "You do not have permission to perform this action")
		c.Abort()
	}
}

func RequireTenantIsolation() gin.HandlerFunc {
	return func(c *gin.Context) {
		val, exists := c.Get(CtxUserKey)
		if !exists {
			c.Next()
			return
		}

		claims := val.(*auth.JWTClaims)
		// Super Admin bypasses restaurant scoping
		if claims.Role == models.RoleSuperAdmin {
			c.Next()
			return
		}

		// Enforce restaurant ID check if provided in route param :restaurantId
		requestedRestID := c.Param("restaurantId")
		if requestedRestID != "" && (claims.RestaurantID == nil || *claims.RestaurantID != requestedRestID) {
			response.Error(c, http.StatusForbidden, "TENANT_ACCESS_DENIED", "You cannot access data outside your assigned restaurant")
			c.Abort()
			return
		}

		c.Next()
	}
}
