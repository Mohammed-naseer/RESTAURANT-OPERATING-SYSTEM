package models

import (
	"time"

	"go.mongodb.org/mongo-driver/v2/bson"
)

type FoodType string

const (
	FoodTypeVeg    FoodType = "VEG"
	FoodTypeNonVeg FoodType = "NON_VEG"
	FoodTypeEgg    FoodType = "EGG"
)

type MenuCategory struct {
	ID           bson.ObjectID `bson:"_id,omitempty" json:"id"`
	RestaurantID string        `bson:"restaurantId" json:"restaurantId"`
	Slug         string        `bson:"slug" json:"slug"`
	Name         string        `bson:"name" json:"name"`
	Description  string        `bson:"description,omitempty" json:"description,omitempty"`
	Order        int           `bson:"order" json:"order"`
	CreatedAt    time.Time     `bson:"createdAt" json:"createdAt"`
}

type DishVariant struct {
	ID         string `bson:"id" json:"id"`
	Name       string `bson:"name" json:"name"`
	PriceMinor int64  `bson:"priceMinor" json:"priceMinor"` // in paise/minor units
}

type DishAddon struct {
	ID         string `bson:"id" json:"id"`
	Name       string `bson:"name" json:"name"`
	PriceMinor int64  `bson:"priceMinor" json:"priceMinor"`
}

type RecipeIngredient struct {
	IngredientID   string  `bson:"ingredientId" json:"ingredientId"`
	IngredientName string  `bson:"ingredientName" json:"ingredientName"`
	Quantity       float64 `bson:"quantity" json:"quantity"`
	Unit           string  `bson:"unit" json:"unit"`
	CostMinor      int64   `bson:"costMinor" json:"costMinor"`
}

type MenuItem struct {
	ID              bson.ObjectID      `bson:"_id,omitempty" json:"id"`
	RestaurantID    string             `bson:"restaurantId" json:"restaurantId"`
	CategoryID      string             `bson:"categoryId" json:"categoryId"`
	CategoryName    string             `bson:"categoryName" json:"categoryName"`
	Name            string             `bson:"name" json:"name"`
	Description     string             `bson:"description" json:"description"`
	PriceMinor      int64              `bson:"priceMinor" json:"priceMinor"` // base price
	Variants        []DishVariant      `bson:"variants,omitempty" json:"variants,omitempty"`
	Addons          []DishAddon        `bson:"addons,omitempty" json:"addons,omitempty"`
	FoodType        FoodType           `bson:"foodType" json:"foodType"`
	SpiceLevel      int                `bson:"spiceLevel" json:"spiceLevel"` // 0, 1, 2, 3
	IsAvailable     bool               `bson:"isAvailable" json:"isAvailable"`
	IsBestseller    bool               `bson:"isBestseller" json:"isBestseller"`
	PrepTimeMinutes int                `bson:"prepTimeMinutes" json:"prepTimeMinutes"`
	Image           string             `bson:"image" json:"image"`
	Recipe          []RecipeIngredient `bson:"recipe,omitempty" json:"recipe,omitempty"`
	EstimatedCost   int64              `bson:"estimatedCostMinor,omitempty" json:"estimatedCostMinor,omitempty"`
	CreatedAt       time.Time          `bson:"createdAt" json:"createdAt"`
	UpdatedAt       time.Time          `bson:"updatedAt" json:"updatedAt"`
}
