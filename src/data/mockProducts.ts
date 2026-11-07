import type { Product } from "../types/product";

export const mockProducts: Product[] = [
  {
    id: "1",
    name: "Wireless Mouse",
    sku: "WM-001",
    category: "accessories",
    price: 24.99,
    stock: 18,
    minimumStock: 5,
  },
  {
    id: "2",
    name: "Mechanical Keyboard",
    sku: "MK-002",
    category: "accessories",
    price: 79.99,
    stock: 10,
    minimumStock: 5,
  },
  {
    id: "3",
    name: "27-inch Monitor",
    sku: "MN-003",
    category: "electronics",
    price: 249.99,
    stock: 7,
    minimumStock: 3,
  },
  {
    id: "4",
    name: "USB-C Hub",
    sku: "UH-004",
    category: "electronics",
    price: 39.99,
    stock: 2,
    minimumStock: 4,
  },
  {
    id: "5",
    name: "Office Chair",
    sku: "OC-005",
    category: "office",
    price: 189.99,
    stock: 5,
    minimumStock: 5,
  },
];