export type ProductCategory=
| "electronics"
| "accessories"
| "office"
| "other"

export type Product={
    id:string;
    name:string;
    sku:string;
    category:ProductCategory;
    price:number;
    stock:number;
    minimumStock:number;
}

export type NewProduct =
  Omit<Product, "id">;

export type ProductUpdates=Partial<NewProduct>;