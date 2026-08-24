package models

import (
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type TableStatus string

const (
	TableStatusAvailable      TableStatus = "AVAILABLE"
	TableStatusOccupied       TableStatus = "OCCUPIED"
	TableStatusOrdering       TableStatus = "ORDERING"
	TableStatusPreparing      TableStatus = "PREPARING"
	TableStatusBillRequested  TableStatus = "BILL_REQUESTED"
	TableStatusPaymentPending TableStatus = "PAYMENT_PENDING"
)

type Table struct {
	ID             bson.ObjectID `bson:"_id,omitempty" json:"id"`
	RestaurantID   string        `bson:"restaurantId" json:"restaurantId"`
	BranchID       string        `bson:"branchId,omitempty" json:"branchId,omitempty"`
	Name           string        `bson:"name" json:"name"` // e.g. "Table 04"
	Capacity       int           `bson:"capacity" json:"capacity"`
	Section        string        `bson:"section" json:"section"` // "Main Hall", "AC Dining", etc.
	Status         TableStatus   `bson:"status" json:"status"`
	CurrentOrderID *string       `bson:"currentOrderId,omitempty" json:"currentOrderId,omitempty"`
	QRToken        string        `bson:"qrToken" json:"qrToken"`
	AssignedWaiter string        `bson:"assignedWaiter,omitempty" json:"assignedWaiter,omitempty"`
	OpenedAt       *time.Time    `bson:"openedAt,omitempty" json:"openedAt,omitempty"`
	CreatedAt      time.Time     `bson:"createdAt" json:"createdAt"`
	UpdatedAt      time.Time     `bson:"updatedAt" json:"updatedAt"`
}

type OrderType string

const (
	OrderTypeDineIn   OrderType = "DINE_IN"
	OrderTypeTakeaway OrderType = "TAKEAWAY"
	OrderTypeDelivery OrderType = "DELIVERY"
)

type OrderStatus string

const (
	OrderStatusNew       OrderStatus = "NEW"
	OrderStatusAccepted  OrderStatus = "ACCEPTED"
	OrderStatusPreparing OrderStatus = "PREPARING"
	OrderStatusReady     OrderStatus = "READY"
	OrderStatusServed    OrderStatus = "SERVED"
	OrderStatusCompleted OrderStatus = "COMPLETED"
	OrderStatusCancelled OrderStatus = "CANCELLED"
)

type PaymentStatus string

const (
	PaymentStatusUnpaid        PaymentStatus = "UNPAID"
	PaymentStatusBillRequested PaymentStatus = "BILL_REQUESTED"
	PaymentStatusPaid          PaymentStatus = "PAID"
	PaymentStatusRefunded      PaymentStatus = "REFUNDED"
)

type PaymentMethod string

const (
	PaymentMethodCash  PaymentMethod = "CASH"
	PaymentMethodUPI   PaymentMethod = "UPI"
	PaymentMethodCard  PaymentMethod = "CARD"
	PaymentMethodSplit PaymentMethod = "SPLIT"
)

type OrderItemModifier struct {
	Name       string `bson:"name" json:"name"`
	PriceMinor int64  `bson:"priceMinor" json:"priceMinor"`
}

type OrderItem struct {
	ID                  string              `bson:"id" json:"id"`
	MenuItemID          string              `bson:"menuItemId" json:"menuItemId"`
	NameSnapshot        string              `bson:"nameSnapshot" json:"nameSnapshot"`
	PriceSnapshotMinor  int64               `bson:"priceSnapshotMinor" json:"priceSnapshotMinor"`
	Quantity            int                 `bson:"quantity" json:"quantity"`
	Modifiers           []OrderItemModifier `bson:"modifiers,omitempty" json:"modifiers,omitempty"`
	FoodType            FoodType            `bson:"foodType" json:"foodType"`
	SpecialInstructions string              `bson:"specialInstructions,omitempty" json:"specialInstructions,omitempty"`
	Status              string              `bson:"status" json:"status"` // PENDING, PREPARING, READY, SERVED
}

type Order struct {
	ID             bson.ObjectID `bson:"_id,omitempty" json:"id"`
	RestaurantID   string        `bson:"restaurantId" json:"restaurantId"`
	BranchID       string        `bson:"branchId,omitempty" json:"branchId,omitempty"`
	OrderNumber    string        `bson:"orderNumber" json:"orderNumber"` // e.g. "ZJ-1042"
	TableID        *string       `bson:"tableId,omitempty" json:"tableId,omitempty"`
	TableName      *string       `bson:"tableName,omitempty" json:"tableName,omitempty"`
	CustomerName   string        `bson:"customerName,omitempty" json:"customerName,omitempty"`
	CustomerPhone  string        `bson:"customerPhone,omitempty" json:"customerPhone,omitempty"`
	OrderType      OrderType     `bson:"orderType" json:"orderType"`
	Status         OrderStatus   `bson:"status" json:"status"`
	Items          []OrderItem   `bson:"items" json:"items"`
	SubtotalMinor  int64         `bson:"subtotalMinor" json:"subtotalMinor"`
	TaxMinor       int64         `bson:"taxMinor" json:"taxMinor"`
	DiscountMinor  int64         `bson:"discountMinor" json:"discountMinor"`
	TotalMinor     int64         `bson:"totalMinor" json:"totalMinor"`
	PaymentStatus  PaymentStatus `bson:"paymentStatus" json:"paymentStatus"`
	PaymentMethod  *PaymentMethod`bson:"paymentMethod,omitempty" json:"paymentMethod,omitempty"`
	SpecialNotes   string        `bson:"specialNotes,omitempty" json:"specialNotes,omitempty"`
	WaiterID       string        `bson:"waiterId,omitempty" json:"waiterId,omitempty"`
	CreatedAt      time.Time     `bson:"createdAt" json:"createdAt"`
	UpdatedAt      time.Time     `bson:"updatedAt" json:"updatedAt"`
}

type OrderStatusHistory struct {
	ID        bson.ObjectID `bson:"_id,omitempty" json:"id"`
	OrderID   bson.ObjectID `bson:"orderId" json:"orderId"`
	OldStatus OrderStatus   `bson:"oldStatus" json:"oldStatus"`
	NewStatus OrderStatus   `bson:"newStatus" json:"newStatus"`
	ChangedBy string        `bson:"changedBy" json:"changedBy"`
	Reason    string        `bson:"reason,omitempty" json:"reason,omitempty"`
	Timestamp time.Time     `bson:"timestamp" json:"timestamp"`
}

type Bill struct {
	ID            bson.ObjectID `bson:"_id,omitempty" json:"id"`
	RestaurantID  string        `bson:"restaurantId" json:"restaurantId"`
	OrderID       bson.ObjectID `bson:"orderId" json:"orderId"`
	BillNumber    string        `bson:"billNumber" json:"billNumber"`
	SubtotalMinor int64         `bson:"subtotalMinor" json:"subtotalMinor"`
	TaxRatePct    float64       `bson:"taxRatePct" json:"taxRatePct"`
	TaxMinor      int64         `bson:"taxMinor" json:"taxMinor"`
	DiscountMinor int64         `bson:"discountMinor" json:"discountMinor"`
	TotalMinor    int64         `bson:"totalMinor" json:"totalMinor"`
	Status        PaymentStatus `bson:"status" json:"status"`
	PaymentMethod PaymentMethod `bson:"paymentMethod,omitempty" json:"paymentMethod,omitempty"`
	GeneratedBy   string        `bson:"generatedBy" json:"generatedBy"`
	SettledAt     *time.Time    `bson:"settledAt,omitempty" json:"settledAt,omitempty"`
	CreatedAt     time.Time     `bson:"createdAt" json:"createdAt"`
}

type Payment struct {
	ID            bson.ObjectID `bson:"_id,omitempty" json:"id"`
	RestaurantID  string        `bson:"restaurantId" json:"restaurantId"`
	BillID        bson.ObjectID `bson:"billId" json:"billId"`
	OrderID       bson.ObjectID `bson:"orderId" json:"orderId"`
	AmountMinor   int64         `bson:"amountMinor" json:"amountMinor"`
	Method        PaymentMethod `bson:"method" json:"method"`
	Status        string        `bson:"status" json:"status"` // SUCCESS, FAILED, REFUNDED
	TransactionRef string       `bson:"transactionRef,omitempty" json:"transactionRef,omitempty"`
	RecordedBy    string        `bson:"recordedBy" json:"recordedBy"`
	CreatedAt     time.Time     `bson:"createdAt" json:"createdAt"`
}
