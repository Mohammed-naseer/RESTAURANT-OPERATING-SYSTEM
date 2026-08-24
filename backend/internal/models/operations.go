package models

import (
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type InventoryMovementType string

const (
	MovementPurchase         InventoryMovementType = "PURCHASE"
	MovementSaleConsumption  InventoryMovementType = "SALE_CONSUMPTION"
	MovementWastage          InventoryMovementType = "WASTAGE"
	MovementAdjustment       InventoryMovementType = "ADJUSTMENT"
	MovementReturn           InventoryMovementType = "RETURN"
	MovementTransfer         InventoryMovementType = "TRANSFER"
)

type InventoryItem struct {
	ID              bson.ObjectID `bson:"_id,omitempty" json:"id"`
	RestaurantID    string        `bson:"restaurantId" json:"restaurantId"`
	Name            string        `bson:"name" json:"name"`
	Category        string        `bson:"category" json:"category"` // MEAT, DAIRY, VEGETABLES, SPICES_OILS, etc.
	Unit            string        `bson:"unit" json:"unit"`         // kg, liters, packs
	CurrentStock    float64       `bson:"currentStock" json:"currentStock"`
	MinThreshold    float64       `bson:"minThreshold" json:"minThreshold"`
	CostPerUnitMinor int64        `bson:"costPerUnitMinor" json:"costPerUnitMinor"`
	SupplierID      string        `bson:"supplierId,omitempty" json:"supplierId,omitempty"`
	SupplierName    string        `bson:"supplierName,omitempty" json:"supplierName,omitempty"`
	LastRestockedAt *time.Time    `bson:"lastRestockedAt,omitempty" json:"lastRestockedAt,omitempty"`
	CreatedAt       time.Time     `bson:"createdAt" json:"createdAt"`
	UpdatedAt       time.Time     `bson:"updatedAt" json:"updatedAt"`
}

type InventoryMovement struct {
	ID            bson.ObjectID         `bson:"_id,omitempty" json:"id"`
	RestaurantID  string                `bson:"restaurantId" json:"restaurantId"`
	IngredientID  string                `bson:"ingredientId" json:"ingredientId"`
	Type          InventoryMovementType `bson:"type" json:"type"`
	QuantityDelta float64               `bson:"quantityDelta" json:"quantityDelta"`
	Unit          string                `bson:"unit" json:"unit"`
	CostMinor     int64                 `bson:"costMinor" json:"costMinor"`
	ReferenceType string                `bson:"referenceType,omitempty" json:"referenceType,omitempty"` // ORDER, PURCHASE, WASTAGE
	ReferenceID   string                `bson:"referenceId,omitempty" json:"referenceId,omitempty"`
	Reason        string                `bson:"reason,omitempty" json:"reason,omitempty"`
	RecordedBy    string                `bson:"recordedBy" json:"recordedBy"`
	CreatedAt     time.Time             `bson:"createdAt" json:"createdAt"`
}

type ExpenseCategory string

const (
	ExpenseCategoryStaffPayroll  ExpenseCategory = "STAFF_PAYROLL"
	ExpenseCategoryRent          ExpenseCategory = "RENT"
	ExpenseCategoryElectricity   ExpenseCategory = "ELECTRICITY"
	ExpenseCategoryGas           ExpenseCategory = "GAS"
	ExpenseCategoryIngredients   ExpenseCategory = "INGREDIENTS"
	ExpenseCategoryPackaging     ExpenseCategory = "PACKAGING"
	ExpenseCategoryMaintenance   ExpenseCategory = "MAINTENANCE"
	ExpenseCategoryOther         ExpenseCategory = "OTHER"
)

type Expense struct {
	ID            bson.ObjectID   `bson:"_id,omitempty" json:"id"`
	RestaurantID  string          `bson:"restaurantId" json:"restaurantId"`
	BranchID      string          `bson:"branchId,omitempty" json:"branchId,omitempty"`
	Title         string          `bson:"title" json:"title"`
	Category      ExpenseCategory `bson:"category" json:"category"`
	AmountMinor   int64           `bson:"amountMinor" json:"amountMinor"`
	Date          string          `bson:"date" json:"date"`
	PaymentMethod string          `bson:"paymentMethod" json:"paymentMethod"`
	InvoiceNumber string          `bson:"invoiceNumber,omitempty" json:"invoiceNumber,omitempty"`
	Notes         string          `bson:"notes,omitempty" json:"notes,omitempty"`
	RecordedBy    string          `bson:"recordedBy" json:"recordedBy"`
	CreatedAt     time.Time       `bson:"createdAt" json:"createdAt"`
}

type Supplier struct {
	ID                 bson.ObjectID `bson:"_id,omitempty" json:"id"`
	RestaurantID       string        `bson:"restaurantId" json:"restaurantId"`
	Name               string        `bson:"name" json:"name"`
	Category           string        `bson:"category" json:"category"`
	Phone              string        `bson:"phone" json:"phone"`
	ContactPerson      string        `bson:"contactPerson" json:"contactPerson"`
	ProductsSupplied   []string      `bson:"productsSupplied" json:"productsSupplied"`
	TotalPurchasesMinor int64        `bson:"totalPurchasesMinor" json:"totalPurchasesMinor"`
	OutstandingMinor   int64         `bson:"outstandingMinor" json:"outstandingMinor"`
	LastPurchaseDate   string        `bson:"lastPurchaseDate,omitempty" json:"lastPurchaseDate,omitempty"`
	CreatedAt          time.Time     `bson:"createdAt" json:"createdAt"`
}

type Customer struct {
	ID               bson.ObjectID `bson:"_id,omitempty" json:"id"`
	RestaurantID     string        `bson:"restaurantId" json:"restaurantId"`
	Name             string        `bson:"name" json:"name"`
	Phone            string        `bson:"phone" json:"phone"`
	TotalOrders      int           `bson:"totalOrders" json:"totalOrders"`
	TotalSpentMinor  int64         `bson:"totalSpentMinor" json:"totalSpentMinor"`
	LastOrderDate    string        `bson:"lastOrderDate" json:"lastOrderDate"`
	FavoriteDishes   []string      `bson:"favoriteDishes" json:"favoriteDishes"`
	LoyaltyPoints    int           `bson:"loyaltyPoints" json:"loyaltyPoints"`
	Tier             string        `bson:"tier" json:"tier"` // PLATINUM, GOLD, SILVER, REGULAR
	CreatedAt        time.Time     `bson:"createdAt" json:"createdAt"`
}

type Notification struct {
	ID           bson.ObjectID `bson:"_id,omitempty" json:"id"`
	RestaurantID string        `bson:"restaurantId" json:"restaurantId"`
	Type         string        `bson:"type" json:"type"` // ORDER, INVENTORY, BILLING, AI_ALERT
	Title        string        `bson:"title" json:"title"`
	Message      string        `bson:"message" json:"message"`
	IsRead       bool          `bson:"isRead" json:"isRead"`
	CreatedAt    time.Time     `bson:"createdAt" json:"createdAt"`
}

type AuditLog struct {
	ID           bson.ObjectID `bson:"_id,omitempty" json:"id"`
	RestaurantID string        `bson:"restaurantId,omitempty" json:"restaurantId,omitempty"`
	UserID       string        `bson:"userId" json:"userId"`
	UserRole     string        `bson:"userRole" json:"userRole"`
	Action       string        `bson:"action" json:"action"`
	Resource     string        `bson:"resource" json:"resource"`
	IPAddress    string        `bson:"ipAddress" json:"ipAddress"`
	Status       string        `bson:"status" json:"status"` // SUCCESS, FAILED, WARNING
	Metadata     string        `bson:"metadata,omitempty" json:"metadata,omitempty"`
	Timestamp    time.Time     `bson:"timestamp" json:"timestamp"`
}
