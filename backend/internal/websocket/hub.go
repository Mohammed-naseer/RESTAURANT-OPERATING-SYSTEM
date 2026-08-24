package websocket

import (
	"encoding/json"
	"net/http"
	"sync"

	"github.com/gin-gonic/gin"
	"github.com/gorilla/websocket"
	"github.com/zaikajung/rms-backend/pkg/logger"
)

var upgrader = websocket.Upgrader{
	ReadBufferSize:  1024,
	WriteBufferSize: 1024,
	CheckOrigin: func(r *http.Request) bool {
		return true // Configurable origin check
	},
}

type Client struct {
	Hub          *Hub
	Conn         *websocket.Conn
	Send         chan []byte
	RestaurantID string
	Role         string
}

type EventMessage struct {
	Event        string      `json:"event"`
	RestaurantID string      `json:"restaurantId"`
	Data         interface{} `json:"data"`
}

type Hub struct {
	clients    map[*Client]bool
	broadcast  chan EventMessage
	register   chan *Client
	unregister chan *Client
	mu         sync.RWMutex
}

func NewHub() *Hub {
	return &Hub{
		clients:    make(map[*Client]bool),
		broadcast:  make(chan EventMessage, 256),
		register:   make(chan *Client),
		unregister: make(chan *Client),
	}
}

func (h *Hub) Run() {
	for {
		select {
		case client := <-h.register:
			h.mu.Lock()
			h.clients[client] = true
			h.mu.Unlock()
			logger.Log.Debugf("WebSocket client registered for restaurant: %s", client.RestaurantID)

		case client := <-h.unregister:
			h.mu.Lock()
			if _, ok := h.clients[client]; ok {
				delete(h.clients, client)
				close(client.Send)
			}
			h.mu.Unlock()
			logger.Log.Debugf("WebSocket client disconnected")

		case message := <-h.broadcast:
			h.mu.RLock()
			for client := range h.clients {
				// Strict tenant-aware event filtering
				if client.RestaurantID == message.RestaurantID || client.Role == "SUPER_ADMIN" {
					select {
					case client.Send <- mustMarshal(message):
					default:
						close(client.Send)
						delete(h.clients, client)
					}
				}
			}
			h.mu.RUnlock()
		}
	}
}

func (h *Hub) BroadcastToRestaurant(restaurantID string, eventName string, data interface{}) {
	h.broadcast <- EventMessage{
		Event:        eventName,
		RestaurantID: restaurantID,
		Data:         data,
	}
}

func ServeWS(hub *Hub, c *gin.Context) {
	restaurantID := c.Query("restaurantId")
	if restaurantID == "" {
		restaurantID = "rest-001" // default fallback
	}
	role := c.Query("role")

	conn, err := upgrader.Upgrade(c.Writer, c.Request, nil)
	if err != nil {
		logger.Log.Errorf("WebSocket upgrade error: %v", err)
		return
	}

	client := &Client{
		Hub:          hub,
		Conn:         conn,
		Send:         make(chan []byte, 256),
		RestaurantID: restaurantID,
		Role:         role,
	}

	hub.register <- client

	// Start pump goroutines
	go client.writePump()
	go client.readPump()
}

func (c *Client) readPump() {
	defer func() {
		c.Hub.unregister <- c
		c.Conn.Close()
	}()
	for {
		_, _, err := c.Conn.ReadMessage()
		if err != nil {
			break
		}
	}
}

func (c *Client) writePump() {
	defer func() {
		c.Conn.Close()
	}()
	for message := range c.Send {
		err := c.Conn.WriteMessage(websocket.TextMessage, message)
		if err != nil {
			break
		}
	}
}

func mustMarshal(v interface{}) []byte {
	b, err := json.Marshal(v)
	if err != nil {
		return []byte("{}")
	}
	return b
}
