package models

import (
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type Role string

const (
	RoleSuperAdmin      Role = "SUPER_ADMIN"
	RoleRestaurantAdmin Role = "RESTAURANT_ADMIN"
	RoleManager         Role = "MANAGER"
	RoleCashier         Role = "CASHIER"
	RoleWaiter          Role = "WAITER"
	RoleKitchen         Role = "KITCHEN"
)

type UserStatus string

const (
	UserStatusActive    UserStatus = "ACTIVE"
	UserStatusSuspended UserStatus = "SUSPENDED"
	UserStatusInvited   UserStatus = "INVITED"
)

type User struct {
	ID             bson.ObjectID `bson:"_id,omitempty" json:"id"`
	Email          string        `bson:"email" json:"email"`
	PasswordHash   string        `bson:"passwordHash,omitempty" json:"-"`
	Name           string        `bson:"name" json:"name"`
	Phone          string        `bson:"phone,omitempty" json:"phone,omitempty"`
	Role           Role          `bson:"role" json:"role"`
	RestaurantID   *string       `bson:"restaurantId,omitempty" json:"restaurantId,omitempty"`
	RestaurantName string        `bson:"restaurantName,omitempty" json:"restaurantName,omitempty"`
	BranchID       *string       `bson:"branchId,omitempty" json:"branchId,omitempty"`
	Status         UserStatus    `bson:"status" json:"status"`
	Pin            string        `bson:"pin,omitempty" json:"pin,omitempty"`
	Permissions    []string      `bson:"permissions" json:"permissions"`
	LastLoginAt    *time.Time    `bson:"lastLoginAt,omitempty" json:"lastLoginAt,omitempty"`
	CreatedAt      time.Time     `bson:"createdAt" json:"createdAt"`
	UpdatedAt      time.Time     `bson:"updatedAt" json:"updatedAt"`
}

type RefreshToken struct {
	ID        bson.ObjectID `bson:"_id,omitempty" json:"id"`
	UserID    bson.ObjectID `bson:"userId" json:"userId"`
	TokenHash string        `bson:"tokenHash" json:"-"`
	ExpiresAt time.Time     `bson:"expiresAt" json:"expiresAt"`
	Revoked   bool          `bson:"revoked" json:"revoked"`
	CreatedAt time.Time     `bson:"createdAt" json:"createdAt"`
}

type RestaurantStatus string

const (
	RestaurantStatusPending   RestaurantStatus = "PENDING"
	RestaurantStatusActive    RestaurantStatus = "ACTIVE"
	RestaurantStatusSuspended RestaurantStatus = "SUSPENDED"
	RestaurantStatusRejected  RestaurantStatus = "REJECTED"
)

type Branch struct {
	ID             string `bson:"id" json:"id"`
	Name           string `bson:"name" json:"name"`
	City           string `bson:"city" json:"city"`
	Address        string `bson:"address" json:"address"`
	ManagerName    string `bson:"managerName" json:"managerName"`
	Phone          string `bson:"phone" json:"phone"`
	Status         string `bson:"status" json:"status"`
	MonthlyRevenue int64  `bson:"monthlyRevenueMinor" json:"monthlyRevenueMinor"`
}

type Restaurant struct {
	ID             bson.ObjectID    `bson:"_id,omitempty" json:"id"`
	Slug           string           `bson:"slug" json:"slug"`
	Name           string           `bson:"name" json:"name"`
	Tagline        string           `bson:"tagline" json:"tagline"`
	Cuisine        string           `bson:"cuisine" json:"cuisine"`
	City           string           `bson:"city" json:"city"`
	OwnerName      string           `bson:"ownerName" json:"ownerName"`
	OwnerEmail     string           `bson:"ownerEmail" json:"ownerEmail"`
	Phone          string           `bson:"phone" json:"phone"`
	Plan           string           `bson:"plan" json:"plan"` // STARTER, PROFESSIONAL, ENTERPRISE
	Status         RestaurantStatus `bson:"status" json:"status"`
	TaxRatePercent float64          `bson:"taxRatePercent" json:"taxRatePercent"` // e.g. 5.0
	GSTIN          string           `bson:"gstin,omitempty" json:"gstin,omitempty"`
	FSSAILicense   string           `bson:"fssaiLicense,omitempty" json:"fssaiLicense,omitempty"`
	Branches       []Branch         `bson:"branches" json:"branches"`
	CreatedAt      time.Time        `bson:"createdAt" json:"createdAt"`
	UpdatedAt      time.Time        `bson:"updatedAt" json:"updatedAt"`
}
