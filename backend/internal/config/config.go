package config

import (
	"os"
	"time"

	"github.com/joho/godotenv"
)

type Config struct {
	AppEnv             string
	Port               string
	AppName            string
	MongoDBURI         string
	MongoDBDatabase    string
	MongoDBTimeout     time.Duration
	JWTAccessSecret    string
	JWTRefreshSecret   string
	AccessTokenExpiry  time.Duration
	RefreshTokenExpiry time.Duration
	FrontendURL        string
	AdminURL           string
	AIProvider         string
	AIAPIKey           string
	AIModel            string
	LogLevel           string
}

func LoadConfig() *Config {
	// Try loading from .env if present
	_ = godotenv.Load()

	mongoTimeout, err := time.ParseDuration(getEnv("MONGODB_TIMEOUT", "10s"))
	if err != nil {
		mongoTimeout = 10 * time.Second
	}

	accessExpiry, err := time.ParseDuration(getEnv("ACCESS_TOKEN_EXPIRY", "15m"))
	if err != nil {
		accessExpiry = 15 * time.Minute
	}

	refreshExpiry, err := time.ParseDuration(getEnv("REFRESH_TOKEN_EXPIRY", "168h"))
	if err != nil {
		refreshExpiry = 168 * time.Hour
	}

	return &Config{
		AppEnv:             getEnv("APP_ENV", "development"),
		Port:               getEnv("PORT", "8080"),
		AppName:            getEnv("APP_NAME", "Zaika Jung RMS API"),
		MongoDBURI:         getEnv("MONGODB_URI", "mongodb://localhost:27017"),
		MongoDBDatabase:    getEnv("MONGODB_DATABASE", "zaika_jung_rms"),
		MongoDBTimeout:     mongoTimeout,
		JWTAccessSecret:    getEnv("JWT_ACCESS_SECRET", "super-secret-jwt-access-key-zaika-jung-2026-prod"),
		JWTRefreshSecret:   getEnv("JWT_REFRESH_SECRET", "super-secret-jwt-refresh-key-zaika-jung-2026-prod"),
		AccessTokenExpiry:  accessExpiry,
		RefreshTokenExpiry: refreshExpiry,
		FrontendURL:        getEnv("FRONTEND_URL", "http://localhost:5173"),
		AdminURL:           getEnv("ADMIN_URL", "http://localhost:5173"),
		AIProvider:         getEnv("AI_PROVIDER", "mock"),
		AIAPIKey:           getEnv("AI_API_KEY", ""),
		AIModel:            getEnv("AI_MODEL", "gemini-1.5-pro"),
		LogLevel:           getEnv("LOG_LEVEL", "debug"),
	}
}

func getEnv(key, fallback string) string {
	if val, ok := os.LookupEnv(key); ok && val != "" {
		return val
	}
	return fallback
}
