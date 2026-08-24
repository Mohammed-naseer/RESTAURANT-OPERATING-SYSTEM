package routes

import (
	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
	"github.com/zaikajung/rms-backend/internal/config"
	"github.com/zaikajung/rms-backend/internal/handlers"
	"github.com/zaikajung/rms-backend/internal/middleware"
	"github.com/zaikajung/rms-backend/internal/models"
	"github.com/zaikajung/rms-backend/internal/websocket"
)

func SetupRouter(
	cfg *config.Config,
	authHandler *handlers.AuthHandler,
	opHandler *handlers.OperationHandler,
	hub *websocket.Hub,
) *gin.Engine {
	if cfg.AppEnv == "production" {
		gin.SetMode(gin.ReleaseMode)
	}

	router := gin.New()
	router.Use(gin.Recovery())

	// CORS Setup
	corsConfig := cors.DefaultConfig()
	corsConfig.AllowOrigins = []string{cfg.FrontendURL, cfg.AdminURL, "http://localhost:5173", "http://localhost:3000"}
	corsConfig.AllowHeaders = []string{"Origin", "Content-Type", "Accept", "Authorization", "X-Requested-With"}
	corsConfig.AllowMethods = []string{"GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"}
	corsConfig.AllowCredentials = true
	router.Use(cors.New(corsConfig))

	// Health Checks
	router.GET("/health", func(c *gin.Context) {
		c.JSON(200, gin.H{"status": "ok", "app": cfg.AppName, "version": "1.0.0"})
	})
	router.GET("/ready", func(c *gin.Context) {
		c.JSON(200, gin.H{"ready": true})
	})

	// Real-Time WebSocket Endpoint
	router.GET("/ws", func(c *gin.Context) {
		websocket.ServeWS(hub, c)
	})

	v1 := router.Group("/api/v1")
	{
		// 1. Public Authentication
		authGroup := v1.Group("/auth")
		{
			authGroup.POST("/login", authHandler.Login)
			authGroup.GET("/me", middleware.RequireAuth(cfg), authHandler.Me)
		}

		// 2. Public Customer QR Ordering APIs (No Login Required)
		publicGroup := v1.Group("/public")
		{
			publicGroup.GET("/menu", opHandler.GetMenu)
			publicGroup.GET("/categories", opHandler.GetCategories)
			publicGroup.GET("/tables/:token", opHandler.GetTableByToken)
			publicGroup.POST("/orders", opHandler.CreateOrder)
		}

		// 3. Authenticated Restaurant Operations
		protected := v1.Group("/")
		protected.Use(middleware.RequireAuth(cfg))
		{
			// Menu Management
			protected.GET("/menu", opHandler.GetMenu)
			protected.GET("/categories", opHandler.GetCategories)

			// Tables & Floor
			protected.GET("/tables", opHandler.GetTables)

			// Orders & Kitchen (KDS)
			protected.GET("/orders", opHandler.ListOrders)
			protected.POST("/orders", opHandler.CreateOrder)
			protected.PATCH("/orders/:id/status", opHandler.UpdateOrderStatus)
			protected.GET("/kitchen/orders", opHandler.ListOrders)

			// Inventory, Expenses, Suppliers, CRM & Staff
			protected.GET("/inventory", opHandler.GetInventory)
			protected.GET("/expenses", opHandler.GetExpenses)
			protected.GET("/suppliers", opHandler.GetSuppliers)
			protected.GET("/customers", opHandler.GetCustomers)
			protected.GET("/staff", opHandler.GetStaff)

			// Dashboard & AI Analytics
			protected.GET("/analytics/dashboard", opHandler.GetDashboardAnalytics)
			protected.GET("/audit-logs", opHandler.GetAuditLogs)
		}

		// 4. Super Admin Protected Routes
		superAdminGroup := v1.Group("/super-admin")
		superAdminGroup.Use(middleware.RequireAuth(cfg), middleware.RequireRole(models.RoleSuperAdmin))
		{
			superAdminGroup.GET("/restaurants", opHandler.GetPlatformRestaurants)
			superAdminGroup.GET("/audit-logs", opHandler.GetAuditLogs)
		}
	}

	return router
}
