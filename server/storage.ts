import { db } from "./db";
import { products, messages, type Product, type InsertProduct, type Message, type InsertMessage } from "@shared/schema";
import { eq } from "drizzle-orm";

export interface IStorage {
  getProducts(category?: string): Promise<Product[]>;
  getProduct(id: number): Promise<Product | undefined>;
  createMessage(message: InsertMessage): Promise<Message>;
  seedProducts(): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  async getProducts(category?: string): Promise<Product[]> {
    if (category) {
      return await db.select().from(products).where(eq(products.category, category));
    }
    return await db.select().from(products);
  }

  async getProduct(id: number): Promise<Product | undefined> {
    const [product] = await db.select().from(products).where(eq(products.id, id));
    return product;
  }

  async createMessage(insertMessage: InsertMessage): Promise<Message> {
    const [message] = await db.insert(messages).values(insertMessage).returning();
    return message;
  }

  async seedProducts(): Promise<void> {
    const existing = await db.select().from(products);
    if (existing.length > 0) return;

    const initialProducts: InsertProduct[] = [
      {
        name: "Dell Latitude 7490",
        description: "Premium business laptop with Intel Core i7, 16GB RAM, and 512GB SSD. Perfect for professionals.",
        price: 25000,
        category: "laptop",
        image: "/images/laptop_1.jpg",
        specs: ["Intel Core i7 8th Gen", "16GB DDR4 RAM", "512GB NVMe SSD", "14-inch FHD Display", "Windows 11 Pro"],
      },
      {
        name: "HP EliteBook 840 G5",
        description: "Sleek and powerful refurbished laptop. Durable design with excellent battery life.",
        price: 23500,
        category: "laptop",
        image: "/images/laptop_2.jpg",
        specs: ["Intel Core i5 8th Gen", "8GB RAM", "256GB SSD", "Bang & Olufsen Audio", "Backlit Keyboard"],
      },
      {
        name: "Lenovo ThinkPad T480",
        description: "The ultimate workhorse. Renowned keyboard and robust build quality.",
        price: 26000,
        category: "laptop",
        image: "/images/laptop_3.jpg",
        specs: ["Intel Core i5 8th Gen", "16GB RAM", "512GB SSD", "Dual Battery System", "Thunderbolt 3"],
      },
      {
        name: "Logitech Wireless Mouse",
        description: "Ergonomic wireless mouse with long battery life.",
        price: 850,
        category: "accessory",
        image: "/images/accessory_1.jpg",
        specs: ["Wireless 2.4GHz", "12-month battery life", "Compact design"],
      },
      {
        name: "Mechanical Keyboard",
        description: "RGB Mechanical keyboard for typing enthusiasts and gamers.",
        price: 2500,
        category: "accessory",
        image: "/images/accessory_2.jpg",
        specs: ["Blue Switches", "RGB Backlight", "Anti-ghosting keys"],
      }
    ];

    await db.insert(products).values(initialProducts);
  }
}

export const storage = new DatabaseStorage();
