export type SaleStatus=
|"completed"
|"cancelled"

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
  status:SaleStatus;
};



export type NewSale=Omit<
  Sale,
  "id"|"invoiceNumber"|"createdAt"|"status"
>;
