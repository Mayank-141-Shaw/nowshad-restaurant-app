// In-memory data store representing database rows
let items = [
  {
    id: "1",
    name: "Classic Cheeseburger",
    price: 9.99,
    category: "Burgers",
    inStock: true,
    createdAt: new Date("2026-08-01").toISOString(),
    updatedAt: new Date("2026-08-01").toISOString()
  },
  {
    id: "2",
    name: "Truffle Fries",
    price: 5.49,
    category: "Sides",
    inStock: true,
    createdAt: new Date("2026-08-02").toISOString(),
    updatedAt: new Date("2026-08-02").toISOString()
  },
  {
    id: "3",
    name: "Mango Smoothie",
    price: 4.99,
    category: "Beverages",
    inStock: false,
    createdAt: new Date("2026-08-03").toISOString(),
    updatedAt: new Date("2026-08-03").toISOString()
  }
];

export const itemModel = {
  /**
   * Get all items, optionally filtered by category or availability
   */
  getAll({ category, inStock } = {}) {
    let filteredItems = [...items];

    if (category) {
      filteredItems = filteredItems.filter(
        (item) => item.category.toLowerCase() === category.toLowerCase()
      );
    }

    if (inStock !== undefined) {
      const targetStock = inStock === "true" || inStock === true;
      filteredItems = filteredItems.filter((item) => item.inStock === targetStock);
    }

    return filteredItems;
  },

  /**
   * Find item by ID
   */
  getById(id) {
    return items.find((item) => item.id === id) || null;
  },

  /**
   * Create a new item
   */
  create(data) {
    const newItem = {
      id: Math.random().toString(36).substring(2, 9),
      name: data.name,
      price: Number(data.price),
      category: data.category || "General",
      inStock: data.inStock !== undefined ? Boolean(data.inStock) : true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    items.push(newItem);
    return newItem;
  },

  /**
   * Update item's fields by ID
   */
  update(id, data) {
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return null;

    const existing = items[index];
    const updatedItem = {
      ...existing,
      ...data,
      // Ensure key system flags or formatting aren't corrupted
      id: existing.id,
      price: data.price !== undefined ? Number(data.price) : existing.price,
      inStock: data.inStock !== undefined ? Boolean(data.inStock) : existing.inStock,
      createdAt: existing.createdAt,
      updatedAt: new Date().toISOString()
    };

    items[index] = updatedItem;
    return updatedItem;
  },

  /**
   * Delete item by ID
   */
  delete(id) {
    const index = items.findIndex((item) => item.id === id);
    if (index === -1) return false;

    items.splice(index, 1);
    return true;
  },

  /**
   * Clear the in-memory array (useful for resetting state in test suites)
   */
  clear() {
    items = [];
  }
};
