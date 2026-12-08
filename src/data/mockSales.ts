import type { Sale } from "../types/sale";

const yesterday=new Date();

yesterday.setDate(yesterday.getDate()-1);

const now = new Date();

const lastMonthDate = new Date(
  now.getFullYear(),
  now.getMonth() - 1,
  15,
  12
);


export const mockSales: Sale[] = [
  {
    id: "1",
    invoiceNumber: "INV-1001",
    items: [],
    totalAmount: 129.99,
    createdAt: new Date().toISOString(),
    status:"completed"
  },
  {
    id: "2",
    invoiceNumber: "INV-1002",
    items: [],
    totalAmount: 74.5,
    createdAt: yesterday.toISOString(),
    status:"completed"
  },
  {
    id: "3",
    invoiceNumber: "INV-1003",
    items: [],
    totalAmount: 249.99,
    createdAt: new Date().toISOString(),
    status:"completed"
  },
  {
    id: "4",
    invoiceNumber: "INV-1004",
    items: [],
    totalAmount: 89.99,
    createdAt: yesterday.toISOString(),
    status:"completed"
  },
  {
  id: "5",
  invoiceNumber: "INV-0999",
  items: [],
  totalAmount: 85.5,
  createdAt: lastMonthDate.toISOString(),
  status:"cancelled"
},
];

