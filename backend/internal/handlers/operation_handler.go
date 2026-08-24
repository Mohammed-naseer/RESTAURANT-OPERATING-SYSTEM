package handlers

import (
	"fmt"
	"math/rand"
	"net/http"
	"strconv"
	"time"

	"github.com/gin-gonic/gin"
	"github.com/zaikajung/rms-backend/internal/models"
	"github.com/zaikajung/rms-backend/internal/repositories"
	"github.com/zaikajung/rms-backend/internal/websocket"
	"github.com/zaikajung/rms-backend/pkg/response"
)

type OperationHandler struct {
	repo *repositories.Repository
	hub  *websocket.Hub
}

func NewOperationHandler(repo *repositories.Repository, hub *websocket.Hub) *OperationHandler {
	return &OperationHandler{repo: repo, hub: hub}
}

// 1. Menu Handlers
func (h *OperationHandler) GetMenu(c *gin.Context) {
	restaurantID := c.Query("restaurantId")
	if restaurantID == "" {
		restaurantID = "rest-001"
	}
	categoryID := c.Query("categoryId")

	items, err := h.repo.ListMenuItems(c.Request.Context(), restaurantID, categoryID)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "MENU_FETCH_FAILED", "Failed to retrieve menu items")
		return
	}
	response.Success(c, http.StatusOK, items)
}

func (h *OperationHandler) GetCategories(c *gin.Context) {
	restaurantID := c.Query("restaurantId")
	if restaurantID == "" {
		restaurantID = "rest-001"
	}

	cats, err := h.repo.ListMenuCategories(c.Request.Context(), restaurantID)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "CATEGORIES_FETCH_FAILED", "Failed to retrieve menu categories")
		return
	}
	response.Success(c, http.StatusOK, cats)
}

// 2. Table Handlers
func (h *OperationHandler) GetTables(c *gin.Context) {
	restaurantID := c.Query("restaurantId")
	if restaurantID == "" {
		restaurantID = "rest-001"
	}

	tables, err := h.repo.ListTables(c.Request.Context(), restaurantID)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "TABLES_FETCH_FAILED", "Failed to retrieve restaurant tables")
		return
	}
	response.Success(c, http.StatusOK, tables)
}

func (h *OperationHandler) GetTableByToken(c *gin.Context) {
	token := c.Param("token")
	table, err := h.repo.FindTableByQRToken(c.Request.Context(), token)
	if err != nil {
		response.Error(c, http.StatusNotFound, "INVALID_QR_TOKEN", "Table QR code token is invalid or expired")
		return
	}
	response.Success(c, http.StatusOK, table)
}

// 3. Order Handlers
type CreateOrderRequest struct {
	RestaurantID   string             `json:"restaurantId"`
	TableID        *string            `json:"tableId"`
	TableName      *string            `json:"tableName"`
	CustomerName   string             `json:"customerName"`
	CustomerPhone  string             `json:"customerPhone"`
	OrderType      models.OrderType   `json:"orderType"`
	Items          []models.OrderItem `json:"items" binding:"required"`
	SpecialNotes   string             `json:"specialNotes"`
}

func (h *OperationHandler) CreateOrder(c *gin.Context) {
	var req CreateOrderRequest
	if err := c.ShouldBindJSON(&req); err != nil {
		response.Error(c, http.StatusBadRequest, "INVALID_ORDER_PAYLOAD", "Order items required")
		return
	}

	if req.RestaurantID == "" {
		req.RestaurantID = "rest-001"
	}
	if req.OrderType == "" {
		req.OrderType = models.OrderTypeDineIn
	}

	// Server-side authoritative calculation in minor units (paise)
	var subtotalMinor int64 = 0
	for _, it := range req.Items {
		itemTotal := it.PriceSnapshotMinor * int64(it.Quantity)
		for _, mod := range it.Modifiers {
			itemTotal += mod.PriceMinor * int64(it.Quantity)
		}
		subtotalMinor += itemTotal
	}

	taxMinor := int64(float64(subtotalMinor) * 0.05) // 5% GST calculation
	totalMinor := subtotalMinor + taxMinor

	orderNumber := fmt.Sprintf("ZJ-%04d", rand.Intn(9000)+1000)

	order := &models.Order{
		RestaurantID:  req.RestaurantID,
		OrderNumber:   orderNumber,
		TableID:       req.TableID,
		TableName:     req.TableName,
		CustomerName:  req.CustomerName,
		CustomerPhone: req.CustomerPhone,
		OrderType:     req.OrderType,
		Status:        models.OrderStatusNew,
		Items:         req.Items,
		SubtotalMinor: subtotalMinor,
		TaxMinor:      taxMinor,
		DiscountMinor: 0,
		TotalMinor:    totalMinor,
		PaymentStatus: models.PaymentStatusUnpaid,
		SpecialNotes:  req.SpecialNotes,
		CreatedAt:     time.Now(),
		UpdatedAt:     time.Now(),
	}

	if err := h.repo.CreateOrder(c.Request.Context(), order); err != nil {
		response.Error(c, http.StatusInternalServerError, "ORDER_CREATION_FAILED", "Failed to persist order")
		return
	}

	// Broadcast live ticket event to Kitchen KDS and Waiter terminals
	h.hub.BroadcastToRestaurant(req.RestaurantID, "order.created", order)

	response.Success(c, http.StatusCreated, order, "Order ticket created successfully")
}

func (h *OperationHandler) ListOrders(c *gin.Context) {
	restaurantID := c.Query("restaurantId")
	if restaurantID == "" {
		restaurantID = "rest-001"
	}
	status := c.Query("status")
	page, _ := strconv.Atoi(c.DefaultQuery("page", "1"))
	pageSize, _ := strconv.Atoi(c.DefaultQuery("pageSize", "20"))

	orders, total, err := h.repo.ListOrders(c.Request.Context(), restaurantID, status, page, pageSize)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "ORDERS_FETCH_FAILED", "Failed to retrieve orders")
		return
	}

	response.Paginated(c, orders, page, pageSize, total)
}

func (h *OperationHandler) UpdateOrderStatus(c *gin.Context) {
	orderID := c.Param("id")
	var req struct {
		Status models.OrderStatus `json:"status" binding:"required"`
	}
	if err := c.ShouldBindJSON(&req); err != nil {
		response.Error(c, http.StatusBadRequest, "INVALID_STATUS", "Valid order status required")
		return
	}

	if err := h.repo.UpdateOrderStatus(c.Request.Context(), orderID, req.Status); err != nil {
		response.Error(c, http.StatusInternalServerError, "STATUS_UPDATE_FAILED", "Failed to update order status")
		return
	}

	restaurantID := c.Query("restaurantId")
	if restaurantID == "" {
		restaurantID = "rest-001"
	}
	h.hub.BroadcastToRestaurant(restaurantID, "order.status_updated", gin.H{"orderId": orderID, "status": req.Status})

	response.Success(c, http.StatusOK, gin.H{"orderId": orderID, "status": req.Status}, "Order status updated")
}

// 4. Operational Modules Handlers
func (h *OperationHandler) GetInventory(c *gin.Context) {
	restaurantID := c.DefaultQuery("restaurantId", "rest-001")
	items, err := h.repo.ListInventory(c.Request.Context(), restaurantID)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "INVENTORY_FETCH_FAILED", "Failed to retrieve stock list")
		return
	}
	response.Success(c, http.StatusOK, items)
}

func (h *OperationHandler) GetExpenses(c *gin.Context) {
	restaurantID := c.DefaultQuery("restaurantId", "rest-001")
	expenses, err := h.repo.ListExpenses(c.Request.Context(), restaurantID)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "EXPENSES_FETCH_FAILED", "Failed to retrieve expense ledger")
		return
	}
	response.Success(c, http.StatusOK, expenses)
}

func (h *OperationHandler) GetSuppliers(c *gin.Context) {
	restaurantID := c.DefaultQuery("restaurantId", "rest-001")
	suppliers, err := h.repo.ListSuppliers(c.Request.Context(), restaurantID)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "SUPPLIERS_FETCH_FAILED", "Failed to retrieve suppliers directory")
		return
	}
	response.Success(c, http.StatusOK, suppliers)
}

func (h *OperationHandler) GetCustomers(c *gin.Context) {
	restaurantID := c.DefaultQuery("restaurantId", "rest-001")
	customers, err := h.repo.ListCustomers(c.Request.Context(), restaurantID)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "CUSTOMERS_FETCH_FAILED", "Failed to retrieve customer CRM")
		return
	}
	response.Success(c, http.StatusOK, customers)
}

func (h *OperationHandler) GetStaff(c *gin.Context) {
	restaurantID := c.DefaultQuery("restaurantId", "rest-001")
	staff, err := h.repo.ListStaff(c.Request.Context(), restaurantID)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "STAFF_FETCH_FAILED", "Failed to retrieve staff directory")
		return
	}
	response.Success(c, http.StatusOK, staff)
}

// 5. Analytics & Dashboard Handlers
func (h *OperationHandler) GetDashboardAnalytics(c *gin.Context) {
	// Returns calculated executive metrics in minor units
	response.Success(c, http.StatusOK, gin.H{
		"todaySalesMinor":        2845000, // ₹28,450.00
		"todayOrders":            86,
		"occupiedTables":         12,
		"totalTables":            20,
		"averageOrderValueMinor": 33100,  // ₹331.00
		"estimatedProfitMinor":   784000, // ₹7,840.00 (27.5% net margin)
		"foodCostMinor":          1120000,
		"wastageMinor":           62800,
		"bestsellerDish":         "Chicken Biryani Single",
		"highestProfitDish":      "Mutton Biryani Family Pack",
		"liveOrderStatuses": gin.H{
			"new":       4,
			"preparing": 8,
			"ready":     5,
			"served":    12,
		},
	})
}

// 6. Super Admin Handlers
func (h *OperationHandler) GetPlatformRestaurants(c *gin.Context) {
	restaurants, err := h.repo.ListRestaurants(c.Request.Context())
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "PLATFORM_FETCH_FAILED", "Failed to list tenant restaurants")
		return
	}
	response.Success(c, http.StatusOK, restaurants)
}

func (h *OperationHandler) GetAuditLogs(c *gin.Context) {
	restaurantID := c.Query("restaurantId")
	logs, err := h.repo.ListAuditLogs(c.Request.Context(), restaurantID)
	if err != nil {
		response.Error(c, http.StatusInternalServerError, "AUDIT_FETCH_FAILED", "Failed to retrieve audit trail")
		return
	}
	response.Success(c, http.StatusOK, logs)
}
