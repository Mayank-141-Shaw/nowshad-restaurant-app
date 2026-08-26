import request from "supertest";
import app from "../src/app.js";
import { itemModel } from "../src/models/itemModel.js";

describe("Restaurant CRUD REST API Tests", () => {
  // Before each test, seed the in-memory database with standard test items
  beforeEach(() => {
    itemModel.clear();
    itemModel.create({ name: "Burger", price: 10.0, category: "Mains", inStock: true });
    itemModel.create({ name: "Fries", price: 4.0, category: "Sides", inStock: true });
    itemModel.create({ name: "Ice Cream", price: 5.0, category: "Desserts", inStock: false });
  });

  describe("GET /health", () => {
    it("should return 200 and custom health status", async () => {
      const response = await request(app).get("/health");
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("status", "UP");
      expect(response.body).toHaveProperty("timestamp");
    });
  });

  describe("GET /api/items", () => {
    it("should fetch all default items", async () => {
      const response = await request(app).get("/api/items");
      expect(response.status).toBe(200);
      expect(response.body).toHaveProperty("success", true);
      expect(response.body.data.length).toBe(3);
    });

    it("should filter items by category", async () => {
      const response = await request(app).get("/api/items?category=mains");
      expect(response.status).toBe(200);
      expect(response.body.data.length).toBe(1);
      expect(response.body.data[0].name).toBe("Burger");
    });

    it("should filter items by inStock availability status", async () => {
      const response = await request(app).get("/api/items?inStock=false");
      expect(response.status).toBe(200);
      expect(response.body.data.length).toBe(1);
      expect(response.body.data[0].name).toBe("Ice Cream");
    });
  });

  describe("GET /api/items/:id", () => {
    it("should get a specific item if it exists", async () => {
      // Fetch list to retrieve a valid ID
      const itemsList = itemModel.getAll();
      const firstItem = itemsList[0];

      const response = await request(app).get(`/api/items/${firstItem.id}`);
      expect(response.status).toBe(200);
      expect(response.body.data.name).toBe("Burger");
    });

    it("should return a 404 when item database record doesn't exist", async () => {
      const response = await request(app).get("/api/items/invalid_id_testing");
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty("success", false);
    });
  });

  describe("POST /api/items", () => {
    it("should construct and insert a new item configuration", async () => {
      const newItem = {
        name: "Coca Cola",
        price: 2.5,
        category: "Beverages",
        inStock: true
      };

      const response = await request(app)
        .post("/api/items")
        .send(newItem);

      expect(response.status).toBe(201);
      expect(response.body.data).toHaveProperty("id");
      expect(response.body.data.name).toBe("Coca Cola");
      expect(response.body.data.price).toBe(2.5);
    });

    it("should return 400 invalid request when name field is missing", async () => {
      const badItem = {
        price: 2.5
      };

      const response = await request(app)
        .post("/api/items")
        .send(badItem);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
      expect(response.body.message).toContain("name");
    });

    it("should return 400 invalid request when price field is negative", async () => {
      const badItem = {
        name: "Tacos",
        price: -1.5
      };

      const response = await request(app)
        .post("/api/items")
        .send(badItem);

      expect(response.status).toBe(400);
      expect(response.body.success).toBe(false);
    });
  });

  describe("PUT /api/items/:id", () => {
    it("should modify existing properties of an item", async () => {
      const itemsList = itemModel.getAll();
      const targetItem = itemsList[0];

      const updates = {
        name: "Double Burger",
        price: 12.5,
        inStock: false
      };

      const response = await request(app)
        .put(`/api/items/${targetItem.id}`)
        .send(updates);

      expect(response.status).toBe(200);
      expect(response.body.data.name).toBe("Double Burger");
      expect(response.body.data.price).toBe(12.5);
      expect(response.body.data.inStock).toBe(false);
    });

    it("should return 404 trying to update non-existing item", async () => {
      const response = await request(app)
        .put("/api/items/invalid_id")
        .send({ name: "Phantom" });

      expect(response.status).toBe(404);
    });

    it("should return 400 trying to update invalid price", async () => {
      const itemsList = itemModel.getAll();
      const targetItem = itemsList[0];

      const response = await request(app)
        .put(`/api/items/${targetItem.id}`)
        .send({ price: -100 });

      expect(response.status).toBe(400);
    });
  });

  describe("DELETE /api/items/:id", () => {
    it("should delete item and make subsequent queries return 404", async () => {
      const itemsList = itemModel.getAll();
      const targetItem = itemsList[0];

      const deleteResponse = await request(app).delete(`/api/items/${targetItem.id}`);
      expect(deleteResponse.status).toBe(200);

      const getResponse = await request(app).get(`/api/items/${targetItem.id}`);
      expect(getResponse.status).toBe(404);
    });

    it("should return 404 trying to delete non-existent item id", async () => {
      const response = await request(app).delete("/api/items/invalid_id");
      expect(response.status).toBe(404);
    });
  });
});
