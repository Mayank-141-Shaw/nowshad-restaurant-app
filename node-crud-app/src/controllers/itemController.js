import { itemModel } from "../models/itemModel.js";

export const itemController = {
  /**
   * GET /api/items
   */
  getItems(req, res) {
    try {
      const { category, inStock } = req.query;
      const items = itemModel.getAll({ category, inStock });
      return res.status(200).json({ success: true, count: items.length, data: items });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },

  /**
   * GET /api/items/:id
   */
  getItemById(req, res) {
    try {
      const item = itemModel.getById(req.params.id);
      if (!item) {
        return res.status(404).json({ success: false, message: `Item with id ${req.params.id} not found` });
      }
      return res.status(200).json({ success: true, data: item });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },

  /**
   * POST /api/items
   */
  createItem(req, res) {
    try {
      const { name, price, category, inStock } = req.body;

      // Validation
      if (!name || typeof name !== "string" || name.trim() === "") {
        return res.status(400).json({ success: false, message: "Valid 'name' is required" });
      }
      if (price === undefined || isNaN(Number(price)) || Number(price) < 0) {
        return res.status(400).json({ success: false, message: "'price' must be a positive number" });
      }

      const newItem = itemModel.create({
        name: name.trim(),
        price,
        category,
        inStock
      });

      return res.status(201).json({ success: true, data: newItem });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },

  /**
   * PUT /api/items/:id
   */
  updateItem(req, res) {
    try {
      const existing = itemModel.getById(req.params.id);
      if (!existing) {
        return res.status(404).json({ success: false, message: `Item with id ${req.params.id} not found` });
      }

      const { name, price, category, inStock } = req.body;

      // Input Validation if provided
      if (name !== undefined && (typeof name !== "string" || name.trim() === "")) {
        return res.status(400).json({ success: false, message: "Valid 'name' cannot be empty" });
      }
      if (price !== undefined && (isNaN(Number(price)) || Number(price) < 0)) {
        return res.status(400).json({ success: false, message: "'price' must be a positive number" });
      }

      const updated = itemModel.update(req.params.id, {
        ...(name !== undefined && { name: name.trim() }),
        ...(price !== undefined && { price: Number(price) }),
        ...(category !== undefined && { category }),
        ...(inStock !== undefined && { inStock })
      });

      return res.status(200).json({ success: true, data: updated });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  },

  /**
   * DELETE /api/items/:id
   */
  deleteItem(req, res) {
    try {
      const deleted = itemModel.delete(req.params.id);
      if (!deleted) {
        return res.status(404).json({ success: false, message: `Item with id ${req.params.id} not found` });
      }
      return res.status(200).json({ success: true, message: "Item deleted successfully" });
    } catch (error) {
      return res.status(500).json({ success: false, message: error.message });
    }
  }
};
