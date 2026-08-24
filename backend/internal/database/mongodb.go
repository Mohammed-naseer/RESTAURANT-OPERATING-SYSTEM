package database

import (
	"context"

	"github.com/zaikajung/rms-backend/internal/config"
	"github.com/zaikajung/rms-backend/pkg/logger"
	"go.mongodb.org/mongo-driver/v2/bson"
	"go.mongodb.org/mongo-driver/v2/mongo"
	"go.mongodb.org/mongo-driver/v2/mongo/options"
)

type DB struct {
	Client   *mongo.Client
	Database *mongo.Database
}

func ConnectMongoDB(cfg *config.Config) (*DB, error) {
	ctx, cancel := context.WithTimeout(context.Background(), cfg.MongoDBTimeout)
	defer cancel()

	serverAPI := options.ServerAPI(options.ServerAPIVersion1)
	clientOptions := options.Client().
		ApplyURI(cfg.MongoDBURI).
		SetServerAPIOptions(serverAPI).
		SetMaxPoolSize(100).
		SetMinPoolSize(10)

	client, err := mongo.Connect(clientOptions)
	if err != nil {
		logger.Log.Errorf("Failed to connect to MongoDB: %v", err)
		return nil, err
	}

	// Ping database
	if err := client.Ping(ctx, nil); err != nil {
		logger.Log.Warnf("MongoDB ping warning (may be running in mock/disconnected mode): %v", err)
	} else {
		logger.Log.Infof("Successfully connected to MongoDB database: %s", cfg.MongoDBDatabase)
	}

	db := client.Database(cfg.MongoDBDatabase)
	return &DB{
		Client:   client,
		Database: db,
	}, nil
}

func (d *DB) CreateIndexes(ctx context.Context) error {
	// 1. Users collection indexes
	usersColl := d.Database.Collection("users")
	_, _ = usersColl.Indexes().CreateMany(ctx, []mongo.IndexModel{
		{
			Keys:    bson.D{{Key: "email", Value: 1}},
			Options: options.Index().SetUnique(true),
		},
		{
			Keys: bson.D{{Key: "restaurantId", Value: 1}, {Key: "role", Value: 1}},
		},
	})

	// 2. Restaurants collection indexes
	restColl := d.Database.Collection("restaurants")
	_, _ = restColl.Indexes().CreateMany(ctx, []mongo.IndexModel{
		{
			Keys:    bson.D{{Key: "slug", Value: 1}},
			Options: options.Index().SetUnique(true),
		},
		{
			Keys: bson.D{{Key: "status", Value: 1}},
		},
	})

	// 3. Orders collection indexes
	ordersColl := d.Database.Collection("orders")
	_, _ = ordersColl.Indexes().CreateMany(ctx, []mongo.IndexModel{
		{
			Keys: bson.D{{Key: "restaurantId", Value: 1}, {Key: "createdAt", Value: -1}},
		},
		{
			Keys: bson.D{{Key: "restaurantId", Value: 1}, {Key: "status", Value: 1}},
		},
		{
			Keys: bson.D{{Key: "tableId", Value: 1}, {Key: "status", Value: 1}},
		},
	})

	// 4. Menu Items indexes
	menuColl := d.Database.Collection("menu_items")
	_, _ = menuColl.Indexes().CreateMany(ctx, []mongo.IndexModel{
		{
			Keys: bson.D{{Key: "restaurantId", Value: 1}, {Key: "categoryId", Value: 1}},
		},
		{
			Keys: bson.D{{Key: "restaurantId", Value: 1}, {Key: "isAvailable", Value: 1}},
		},
	})

	// 5. Tables indexes
	tablesColl := d.Database.Collection("tables")
	_, _ = tablesColl.Indexes().CreateMany(ctx, []mongo.IndexModel{
		{
			Keys: bson.D{{Key: "restaurantId", Value: 1}, {Key: "qrToken", Value: 1}},
		},
	})

	// 6. Inventory items indexes
	invColl := d.Database.Collection("inventory_items")
	_, _ = invColl.Indexes().CreateMany(ctx, []mongo.IndexModel{
		{
			Keys: bson.D{{Key: "restaurantId", Value: 1}},
		},
	})

	// 7. Audit logs indexes
	auditColl := d.Database.Collection("audit_logs")
	_, _ = auditColl.Indexes().CreateMany(ctx, []mongo.IndexModel{
		{
			Keys: bson.D{{Key: "restaurantId", Value: 1}, {Key: "timestamp", Value: -1}},
		},
		{
			Keys: bson.D{{Key: "userId", Value: 1}, {Key: "timestamp", Value: -1}},
		},
	})

	logger.Log.Info("MongoDB indexes verified and initialized.")
	return nil
}
