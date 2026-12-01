export type SaleItem = {
  id: string;
  productId: string;
  productName: string;
  productSku: string;
  quantity: number;
  unitPrice: number;
};

export type Sale = {
  id: string;
  invoiceNumber: string;
  items: SaleItem[];
  totalAmount: number;
  createdAt: string;
};

export type NewSale=Omit<
  Sale,
  "id"|"invoiceNumber"|"createdAt"
>;