package repositories

import (
	"context"
	"time"

	"github.com/zaikajung/rms-backend/internal/database"
	"github.com/zaikajung/rms-backend/internal/models"
	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
)

type Repository struct {
	db *database.DB
}

func NewRepository(db *database.DB) *Repository {
	return &Repository{db: db}
}

// User repository methods
func (r *Repository) FindUserByEmail(ctx context.Context, email string) (*models.User, error) {
	var user models.User
	err := r.db.Database.Collection("users").FindOne(ctx, bson.M{"email": email}).Decode(&user)
	if err != nil {
		return nil, err
	}
	return &user, nil
}

func (r *Repository) CreateUser(ctx context.Context, user *models.User) error {
	user.CreatedAt = time.Now()
	user.UpdatedAt = time.Now()
	res, err := r.db.Database.Collection("users").InsertOne(ctx, user)
	if err != nil {
		return err
	}
	user.ID = res.InsertedID.(bson.ObjectID)
	return nil
}

func (r *Repository) ListStaff(ctx context.Context, restaurantID string) ([]models.User, error) {
	filter := bson.M{"restaurantId": restaurantID}
	cursor, err := r.db.Database.Collection("users").Find(ctx, filter)
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var staff []models.User
	if err := cursor.All(ctx, &staff); err != nil {
		return nil, err
	}
	return staff, nil
}

// Restaurant repository methods
func (r *Repository) FindRestaurantByID(ctx context.Context, id string) (*models.Restaurant, error) {
	objID, err := bson.ObjectIDFromHex(id)
	if err != nil {
		return nil, err
	}
	var rest models.Restaurant
	err = r.db.Database.Collection("restaurants").FindOne(ctx, bson.M{"_id": objID}).Decode(&rest)
	if err != nil {
		return nil, err
	}
	return &rest, nil
}

func (r *Repository) ListRestaurants(ctx context.Context) ([]models.Restaurant, error) {
	cursor, err := r.db.Database.Collection("restaurants").Find(ctx, bson.M{})
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var list []models.Restaurant
	if err := cursor.All(ctx, &list); err != nil {
		return nil, err
	}
	return list, nil
}

// Menu repository methods
func (r *Repository) ListMenuItems(ctx context.Context, restaurantID string, categoryID string) ([]models.MenuItem, error) {
	filter := bson.M{"restaurantId": restaurantID}
	if categoryID != "" {
		filter["categoryId"] = categoryID
	}

	cursor, err := r.db.Database.Collection("menu_items").Find(ctx, filter)
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var items []models.MenuItem
	if err := cursor.All(ctx, &items); err != nil {
		return nil, err
	}
	return items, nil
}

func (r *Repository) ListMenuCategories(ctx context.Context, restaurantID string) ([]models.MenuCategory, error) {
	filter := bson.M{"restaurantId": restaurantID}
	opts := options.Find().SetSort(bson.D{{Key: "order", Value: 1}})
	cursor, err := r.db.Database.Collection("menu_categories").Find(ctx, filter, opts)
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var cats []models.MenuCategory
	if err := cursor.All(ctx, &cats); err != nil {
		return nil, err
	}
	return cats, nil
}

// Table repository methods
func (r *Repository) ListTables(ctx context.Context, restaurantID string) ([]models.Table, error) {
	filter := bson.M{"restaurantId": restaurantID}
	cursor, err := r.db.Database.Collection("tables").Find(ctx, filter)
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var tables []models.Table
	if err := cursor.All(ctx, &tables); err != nil {
		return nil, err
	}
	return tables, nil
}

func (r *Repository) FindTableByQRToken(ctx context.Context, token string) (*models.Table, error) {
	var table models.Table
	err := r.db.Database.Collection("tables").FindOne(ctx, bson.M{"qrToken": token}).Decode(&table)
	if err != nil {
		return nil, err
	}
	return &table, nil
}

// Order repository methods
func (r *Repository) CreateOrder(ctx context.Context, order *models.Order) error {
	order.CreatedAt = time.Now()
	order.UpdatedAt = time.Now()
	res, err := r.db.Database.Collection("orders").InsertOne(ctx, order)
	if err != nil {
		return err
	}
	order.ID = res.InsertedID.(bson.ObjectID)
	return nil
}

func (r *Repository) ListOrders(ctx context.Context, restaurantID string, status string, page, pageSize int) ([]models.Order, int64, error) {
	filter := bson.M{"restaurantId": restaurantID}
	if status != "" {
		filter["status"] = status
	}

	total, err := r.db.Database.Collection("orders").CountDocuments(ctx, filter)
	if err != nil {
		return nil, 0, err
	}

	skip := int64((page - 1) * pageSize)
	opts := options.Find().SetSort(bson.D{{Key: "createdAt", Value: -1}}).SetSkip(skip).SetLimit(int64(pageSize))

	cursor, err := r.db.Database.Collection("orders").Find(ctx, filter, opts)
	if err != nil {
		return nil, 0, err
	}
	defer cursor.Close(ctx)

	var orders []models.Order
	if err := cursor.All(ctx, &orders); err != nil {
		return nil, 0, err
	}
	return orders, total, nil
}

func (r *Repository) UpdateOrderStatus(ctx context.Context, orderID string, newStatus models.OrderStatus) error {
	objID, err := bson.ObjectIDFromHex(orderID)
	if err != nil {
		return err
	}

	update := bson.M{
		"$set": bson.M{
			"status":    newStatus,
			"updatedAt": time.Now(),
		},
	}
	_, err = r.db.Database.Collection("orders").UpdateOne(ctx, bson.M{"_id": objID}, update)
	return err
}

// Inventory & Expense repository methods
func (r *Repository) ListInventory(ctx context.Context, restaurantID string) ([]models.InventoryItem, error) {
	filter := bson.M{"restaurantId": restaurantID}
	cursor, err := r.db.Database.Collection("inventory_items").Find(ctx, filter)
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var items []models.InventoryItem
	if err := cursor.All(ctx, &items); err != nil {
		return nil, err
	}
	return items, nil
}

func (r *Repository) ListExpenses(ctx context.Context, restaurantID string) ([]models.Expense, error) {
	filter := bson.M{"restaurantId": restaurantID}
	opts := options.Find().SetSort(bson.D{{Key: "date", Value: -1}})
	cursor, err := r.db.Database.Collection("expenses").Find(ctx, filter, opts)
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var expenses []models.Expense
	if err := cursor.All(ctx, &expenses); err != nil {
		return nil, err
	}
	return expenses, nil
}

func (r *Repository) ListSuppliers(ctx context.Context, restaurantID string) ([]models.Supplier, error) {
	filter := bson.M{"restaurantId": restaurantID}
	cursor, err := r.db.Database.Collection("suppliers").Find(ctx, filter)
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var suppliers []models.Supplier
	if err := cursor.All(ctx, &suppliers); err != nil {
		return nil, err
	}
	return suppliers, nil
}

func (r *Repository) ListCustomers(ctx context.Context, restaurantID string) ([]models.Customer, error) {
	filter := bson.M{"restaurantId": restaurantID}
	cursor, err := r.db.Database.Collection("customers").Find(ctx, filter)
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var customers []models.Customer
	if err := cursor.All(ctx, &customers); err != nil {
		return nil, err
	}
	return customers, nil
}

func (r *Repository) ListAuditLogs(ctx context.Context, restaurantID string) ([]models.AuditLog, error) {
	filter := bson.M{}
	if restaurantID != "" {
		filter["restaurantId"] = restaurantID
	}
	opts := options.Find().SetSort(bson.D{{Key: "timestamp", Value: -1}}).SetLimit(50)
	cursor, err := r.db.Database.Collection("audit_logs").Find(ctx, filter, opts)
	if err != nil {
		return nil, err
	}
	defer cursor.Close(ctx)

	var logs []models.AuditLog
	if err := cursor.All(ctx, &logs); err != nil {
		return nil, err
	}
	return logs, nil
}
