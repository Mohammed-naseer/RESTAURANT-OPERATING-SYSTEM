package seed

import (
	"context"
	"time"

	"github.com/zaikajung/rms-backend/internal/auth"
	"github.com/zaikajung/rms-backend/internal/database"
	"github.com/zaikajung/rms-backend/internal/models"
	"github.com/zaikajung/rms-backend/pkg/logger"
	"go.mongodb.org/mongo-driver/v2/bson"
)

func SeedInitialData(db *database.DB) error {
	ctx := context.Background()

	// Check if already seeded
	count, _ := db.Database.Collection("users").CountDocuments(ctx, bson.M{})
	if count > 0 {
		logger.Log.Info("Database already contains seed records. Skipping seed.")
		return nil
	}

	logger.Log.Info("Seeding initial Zaika Jung RMS database with authentic menu and staff accounts...")

	// 1. Seed Restaurant #001 Zaika Jung
	restID := bson.NewObjectID()
	restaurant := models.Restaurant{
		ID:             restID,
		Slug:           "zaika-jung",
		Name:           "Zaika Jung Cafe & Restaurant",
		Tagline:        "Flavors that bring people together",
		Cuisine:        "Hyderabadi Mughlai, Tandoor & Indo-Chinese",
		City:           "Hyderabad (Heritage Food Blvd)",
		OwnerName:      "Naseer Ahmed",
		OwnerEmail:     "owner@zaikajung.com",
		Phone:          "9876543210",
		Plan:           "ENTERPRISE",
		Status:         models.RestaurantStatusActive,
		TaxRatePercent: 5.0,
		GSTIN:          "36AAACZ1234F1Z5",
		FSSAILicense:   "13624014000889",
		Branches: []models.Branch{
			{
				ID:             "b-1",
				Name:           "Main Heritage Boulevard",
				City:           "Hyderabad",
				Address:        "Plot 42, Heritage Food Blvd",
				ManagerName:    "Tariq Khan",
				Phone:          "9848022334",
				Status:         "ACTIVE",
				MonthlyRevenue: 124500000,
			},
		},
		CreatedAt: time.Now(),
		UpdatedAt: time.Now(),
	}
	_, _ = db.Database.Collection("restaurants").InsertOne(ctx, restaurant)

	// 2. Seed Users
	defaultHash, _ := auth.HashPassword("password123")
	restIDStr := "rest-001"

	users := []models.User{
		{
			Email:        "admin@platform.com",
			PasswordHash: defaultHash,
			Name:         "Super Admin Master",
			Role:         models.RoleSuperAdmin,
			Status:       models.UserStatusActive,
			Permissions:  []string{"*"},
			CreatedAt:    time.Now(),
			UpdatedAt:    time.Now(),
		},
		{
			Email:          "owner@zaikajung.com",
			PasswordHash:   defaultHash,
			Name:           "Naseer Ahmed (Owner)",
			Role:           models.RoleRestaurantAdmin,
			RestaurantID:   &restIDStr,
			RestaurantName: "Zaika Jung Cafe & Restaurant",
			Status:         models.UserStatusActive,
			Permissions:    []string{"*"},
			CreatedAt:      time.Now(),
			UpdatedAt:      time.Now(),
		},
		{
			Email:          "manager@zaikajung.com",
			PasswordHash:   defaultHash,
			Name:           "Tariq Khan (Manager)",
			Role:           models.RoleManager,
			RestaurantID:   &restIDStr,
			RestaurantName: "Zaika Jung Cafe & Restaurant",
			Status:         models.UserStatusActive,
			Permissions:    []string{"orders.*", "menu.*", "tables.*", "inventory.*"},
			CreatedAt:      time.Now(),
			UpdatedAt:      time.Now(),
		},
		{
			Email:          "cashier@zaikajung.com",
			PasswordHash:   defaultHash,
			Name:           "Imran (Cashier POS)",
			Role:           models.RoleCashier,
			RestaurantID:   &restIDStr,
			RestaurantName: "Zaika Jung Cafe & Restaurant",
			Status:         models.UserStatusActive,
			Permissions:    []string{"billing.*", "orders.read"},
			CreatedAt:      time.Now(),
			UpdatedAt:      time.Now(),
		},
		{
			Email:          "kitchen@zaikajung.com",
			PasswordHash:   defaultHash,
			Name:           "Chef Farhan (Head Chef)",
			Role:           models.RoleKitchen,
			RestaurantID:   &restIDStr,
			RestaurantName: "Zaika Jung Cafe & Restaurant",
			Status:         models.UserStatusActive,
			Permissions:    []string{"kitchen.*"},
			CreatedAt:      time.Now(),
			UpdatedAt:      time.Now(),
		},
		{
			Email:          "waiter@zaikajung.com",
			PasswordHash:   defaultHash,
			Name:           "Sameer (Floor Captain)",
			Role:           models.RoleWaiter,
			RestaurantID:   &restIDStr,
			RestaurantName: "Zaika Jung Cafe & Restaurant",
			Status:         models.UserStatusActive,
			Permissions:    []string{"orders.create", "tables.read"},
			CreatedAt:      time.Now(),
			UpdatedAt:      time.Now(),
		},
	}

	for _, u := range users {
		_, _ = db.Database.Collection("users").InsertOne(ctx, u)
	}

	// 3. Seed Menu Categories & Dishes with minor unit pricing
	categories := []models.MenuCategory{
		{Slug: "biryani", Name: "Biryani & Dum Specialties", RestaurantID: restIDStr, Order: 1, CreatedAt: time.Now()},
		{Slug: "chinese-starters", Name: "Chinese & Charcoal Starters", RestaurantID: restIDStr, Order: 2, CreatedAt: time.Now()},
		{Slug: "tandoori-kebabs", Name: "Tandoori & Clay Oven Kebabs", RestaurantID: restIDStr, Order: 3, CreatedAt: time.Now()},
		{Slug: "chicken-curries", Name: "Chicken Mughlai Curries", RestaurantID: restIDStr, Order: 4, CreatedAt: time.Now()},
		{Slug: "shawarma-grill", Name: "Shawarma & Arabian Grill", RestaurantID: restIDStr, Order: 5, CreatedAt: time.Now()},
		{Slug: "rotis-breads", Name: "Tandoori Breads & Naan", RestaurantID: restIDStr, Order: 6, CreatedAt: time.Now()},
	}
	for _, c := range categories {
		_, _ = db.Database.Collection("menu_categories").InsertOne(ctx, c)
	}

	dishes := []models.MenuItem{
		{
			RestaurantID: restIDStr, CategoryID: "biryani", CategoryName: "Biryani",
			Name: "Chicken Biryani Single", Description: "Fragrant basmati rice dum cooked with juicy chicken, zafran, and aromatic whole spices.",
			PriceMinor: 18000, FoodType: models.FoodTypeNonVeg, SpiceLevel: 2, IsAvailable: true, IsBestseller: true, PrepTimeMinutes: 10,
			Image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800", CreatedAt: time.Now(), UpdatedAt: time.Now(),
		},
		{
			RestaurantID: restIDStr, CategoryID: "biryani", CategoryName: "Biryani",
			Name: "Chicken Biryani Full", Description: "Generous portion with 2 large tender chicken pieces and aromatic spiced basmati rice.",
			PriceMinor: 25000, FoodType: models.FoodTypeNonVeg, SpiceLevel: 2, IsAvailable: true, IsBestseller: true, PrepTimeMinutes: 12,
			Image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800", CreatedAt: time.Now(), UpdatedAt: time.Now(),
		},
		{
			RestaurantID: restIDStr, CategoryID: "biryani", CategoryName: "Biryani",
			Name: "Mutton Biryani Full", Description: "Tender baby goat meat marinated overnight and dum cooked to perfection with aged basmati rice.",
			PriceMinor: 35000, FoodType: models.FoodTypeNonVeg, SpiceLevel: 2, IsAvailable: true, IsBestseller: true, PrepTimeMinutes: 15,
			Image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?w=800", CreatedAt: time.Now(), UpdatedAt: time.Now(),
		},
		{
			RestaurantID: restIDStr, CategoryID: "chinese-starters", CategoryName: "Chinese Starters",
			Name: "Chicken 65", Description: "Crispy fried boneless chicken tossed in spicy yogurt, curry leaves, and green chili sauce.",
			PriceMinor: 26000, FoodType: models.FoodTypeNonVeg, SpiceLevel: 3, IsAvailable: true, IsBestseller: true, PrepTimeMinutes: 15,
			Image: "https://images.unsplash.com/photo-1610057099443-fde8c4d50f91?w=800", CreatedAt: time.Now(), UpdatedAt: time.Now(),
		},
		{
			RestaurantID: restIDStr, CategoryID: "chicken-curries", CategoryName: "Chicken Curries",
			Name: "Butter Chicken", Description: "Tandoori chicken simmered in rich creamy tomato, cashew nut, and butter gravy.",
			PriceMinor: 30000, FoodType: models.FoodTypeNonVeg, SpiceLevel: 1, IsAvailable: true, IsBestseller: true, PrepTimeMinutes: 18,
			Image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=800", CreatedAt: time.Now(), UpdatedAt: time.Now(),
		},
		{
			RestaurantID: restIDStr, CategoryID: "rotis-breads", CategoryName: "Rotis & Breads",
			Name: "Garlic Naan", Description: "Refined flour clay oven flatbread baked with chopped garlic and butter glaze.",
			PriceMinor: 5000, FoodType: models.FoodTypeVeg, SpiceLevel: 0, IsAvailable: true, PrepTimeMinutes: 5,
			Image: "https://images.unsplash.com/photo-1601050690597-df0568f70950?w=800", CreatedAt: time.Now(), UpdatedAt: time.Now(),
		},
	}
	for _, d := range dishes {
		_, _ = db.Database.Collection("menu_items").InsertOne(ctx, d)
	}

	// 4. Seed Tables
	tables := []models.Table{
		{RestaurantID: restIDStr, Name: "Table 01", Capacity: 2, Section: "Main Hall", Status: models.TableStatusAvailable, QRToken: "qr-tok-t01", CreatedAt: time.Now(), UpdatedAt: time.Now()},
		{RestaurantID: restIDStr, Name: "Table 02", Capacity: 4, Section: "Main Hall", Status: models.TableStatusAvailable, QRToken: "qr-tok-t02", CreatedAt: time.Now(), UpdatedAt: time.Now()},
		{RestaurantID: restIDStr, Name: "Table 03", Capacity: 4, Section: "AC Dining", Status: models.TableStatusAvailable, QRToken: "qr-tok-t03", CreatedAt: time.Now(), UpdatedAt: time.Now()},
		{RestaurantID: restIDStr, Name: "Table 04", Capacity: 6, Section: "AC Dining", Status: models.TableStatusAvailable, QRToken: "qr-tok-t04", CreatedAt: time.Now(), UpdatedAt: time.Now()},
		{RestaurantID: restIDStr, Name: "Table 05", Capacity: 6, Section: "Family Section", Status: models.TableStatusAvailable, QRToken: "qr-tok-t05", CreatedAt: time.Now(), UpdatedAt: time.Now()},
	}
	for _, t := range tables {
		_, _ = db.Database.Collection("tables").InsertOne(ctx, t)
	}

	logger.Log.Info("Initial seed completed successfully.")
	return nil
}
