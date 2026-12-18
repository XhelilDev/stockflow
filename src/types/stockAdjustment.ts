export type AdjustmentType =
  | "add"
  | "remove";

export type StockAdjustment = {
  id: string;
  productId: string;
  adjustmentType: AdjustmentType;
  quantity: number;
  reason: string;
  createdAt: string;
};

export type NewStockAdjustment = Omit<
  StockAdjustment,
  "id" | "createdAt"
>;