import type { Sale } from "../types/sale";

const yesterday=new Date();

yesterday.setDate(yesterday.getDate()-1);


export const mockSales: Sale[] = [
  {
    id: "1",
    invoiceNumber: "INV-1001",
    totalAmount: 129.99,
    createdAt: new Date().toISOString(),
  },
  {
    id: "2",
    invoiceNumber: "INV-1002",
    totalAmount: 74.5,
    createdAt: yesterday.toISOString(),
  },
  {
    id: "3",
    invoiceNumber: "INV-1003",
    totalAmount: 249.99,
    createdAt: new Date().toISOString(),
  },
  {
    id: "4",
    invoiceNumber: "INV-1004",
    totalAmount: 89.99,
    createdAt: yesterday.toISOString(),
  },
];

