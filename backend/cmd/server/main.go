package main

import (
	"context"
	"fmt"
	"net/http"
	"os"
	"os/signal"
	"syscall"
	"time"

	"github.com/zaikajung/rms-backend/internal/config"
	"github.com/zaikajung/rms-backend/internal/database"
	"github.com/zaikajung/rms-backend/internal/handlers"
	"github.com/zaikajung/rms-backend/internal/repositories"
	"github.com/zaikajung/rms-backend/internal/routes"
	"github.com/zaikajung/rms-backend/internal/seed"
	"github.com/zaikajung/rms-backend/internal/websocket"
	"github.com/zaikajung/rms-backend/pkg/logger"
)

func main() {
	// 1. Load Configurations
	cfg := config.LoadConfig()

	// 2. Initialize Structured Logger
	log := logger.InitLogger(cfg.AppEnv)
	defer logger.Sync()

	log.Infof("Starting %s on port %s [%s]", cfg.AppName, cfg.Port, cfg.AppEnv)

	// 3. Connect MongoDB
	db, err := database.ConnectMongoDB(cfg)
	if err != nil {
		log.Warnf("MongoDB connection failed or deferred: %v", err)
	} else {
		_ = db.CreateIndexes(context.Background())
		_ = seed.SeedInitialData(db)
	}

	// 4. Initialize Data Repository Layer
	repo := repositories.NewRepository(db)

	// 5. Initialize Real-Time WebSocket Hub
	hub := websocket.NewHub()
	go hub.Run()

	// 6. Initialize HTTP Handlers
	authHandler := handlers.NewAuthHandler(repo, cfg)
	opHandler := handlers.NewOperationHandler(repo, hub)

	// 7. Setup Router & Routes
	router := routes.SetupRouter(cfg, authHandler, opHandler, hub)

	// 8. Start HTTP Server with Graceful Shutdown
	srv := &http.Server{
		Addr:         fmt.Sprintf(":%s", cfg.Port),
		Handler:      router,
		ReadTimeout:  15 * time.Second,
		WriteTimeout: 15 * time.Second,
		IdleTimeout:  60 * time.Second,
	}

	go func() {
		log.Infof("Server listening on http://localhost:%s", cfg.Port)
		if err := srv.ListenAndServe(); err != nil && err != http.ErrServerClosed {
			log.Fatalf("Server listen failed: %v", err)
		}
	}()

	// Graceful shutdown handling
	quit := make(chan os.Signal, 1)
	signal.Notify(quit, syscall.SIGINT, syscall.SIGTERM)
	<-quit

	log.Info("Shutting down server gracefully...")
	ctx, cancel := context.WithTimeout(context.Background(), 5*time.Second)
	defer cancel()

	if err := srv.Shutdown(ctx); err != nil {
		log.Fatalf("Server forced to shutdown: %v", err)
	}

	log.Info("Server exited cleanly.")
}
