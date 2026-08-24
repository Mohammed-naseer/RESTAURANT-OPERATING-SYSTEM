package handlers

import (
	"net/http"

	"github.com/gin-gonic/gin"
	"github.com/zaikajung/rms-backend/internal/auth"
	"github.com/zaikajung/rms-backend/internal/config"
	"github.com/zaikajung/rms-backend/internal/models"
	"github.com/zaikajung/rms-backend/internal/repositories"
	"github.com/zaikajung/rms-backend/pkg/response"
)

type AuthHandler struct {
	repo *repositories.Repository
	cfg  *config.Config
}

func NewAuthHandler(repo *repositories.Repository, cfg *config.Config) *AuthHandler {
	return &AuthHandler{repo: repo, cfg: cfg}
}

type LoginRequest struct {
	Email    string `json:"email" binding:"required,email"`
	Password string `json:"password" binding:"required"`
}

type LoginResponse struct {
	AccessToken  string       `json:"accessToken"`
	RefreshToken string       `json:"refreshToken"`
	User         *models.User `json:"user"`
}

func (h *AuthHandler) Login(c *gin.Context) {
	var req LoginRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.Error(c, http.StatusBadRequest, "INVALID_REQUEST_PAYLOAD", "Valid email and password required")
		return
	}

	user, err := h.repo.FindUserByEmail(c.Request.Context(), req.Email)
	if err != nil {
		response.Error(c, http.StatusUnauthorized, "INVALID_CREDENTIALS", "Invalid email or password")
		return
	}

	if !auth.CheckPasswordHash(req.Password, user.PasswordHash) {
		response.Error(c, http.StatusUnauthorized, "INVALID_CREDENTIALS", "Invalid email or password")
		return
	}

	accessToken, err := auth.GenerateAccessToken(user, h.cfg.JWTAccessSecret, h.cfg.AccessTokenExpiry)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "TOKEN_GENERATION_FAILED", "Failed to generate session token")
		return
	}

	refreshToken, _ := auth.GenerateAccessToken(user, h.cfg.JWTRefreshSecret, h.cfg.RefreshTokenExpiry)

	response.Success(c, http.StatusOK, LoginResponse{
		AccessToken:  accessToken,
		RefreshToken: refreshToken,
		User:         user,
	}, "Authentication successful")
}

func (h *AuthHandler) Me(c *gin.Context) {
	claimsVal, exists := c.Get("auth_user")
	if !exists {
		response.Error(c, http.StatusUnauthorized, "UNAUTHORIZED", "Authentication required")
		return
	}

	claims := claimsVal.(*auth.JWTClaims)
	user, err := h.repo.FindUserByEmail(c.Request.Context(), claims.Email)
	if err != nil {
		response.Error(c, http.StatusNotFound, "USER_NOT_FOUND", "Authenticated user profile not found")
		return
	}

	response.Success(c, http.StatusOK, user)
}
