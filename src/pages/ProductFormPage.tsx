import { useState,type ChangeEvent,type SubmitEvent} from "react";
import type {ProductCategory,NewProduct,Product,ProductUpdates} from "../types/product";
import { Link,useNavigate,useParams } from "react-router";

type ProductFormData = {
  name: string;
  sku: string;
  category: ProductCategory;
  price: string;
  stock: string;
  minimumStock: string;
};

type ProductFormErrors = {
  name?: string;
  sku?: string;
  price?: string;
  stock?: string;
  minimumStock?: string;
};


const initialFormData:ProductFormData={
  name:"",
  sku:"",
  category:"electronics",
  price:"",
  stock:"",
  minimumStock:""
}

function createFormDataFromProduct(
  product: Product
): ProductFormData {
  return {
    name: product.name,
    sku: product.sku,
    category: product.category,
    price: String(product.price),
    stock: String(product.stock),
    minimumStock: String(
      product.minimumStock
    ),
  };
}

type ProductFormPageProps = {
  products: Product[];

  onAddProduct: (
    newProduct: NewProduct
  ) => void;

  onUpdateProduct: (
    productId: string,
    updates: ProductUpdates
  ) => void;
};

export default function ProductFormPage({
  products,
  onAddProduct,
  onUpdateProduct,
}: ProductFormPageProps) {
   const navigate=useNavigate();
   const {productId}=useParams<{
    productId:string;
  }>();
  const isEditMode=Boolean(productId);
  const productToEdit=products.find((product)=>product.id===productId); 
  const [formData, setFormData] =
  useState<ProductFormData>(() => {
    if (productToEdit) {
      return createFormDataFromProduct(
        productToEdit
      );
    }

    return initialFormData;
  });
  const [errors,setErrors]=useState<ProductFormErrors>({});


function handleChange(
  event: ChangeEvent<
    HTMLInputElement | HTMLSelectElement
  >
) {
  const { name, value } = event.target;

  setFormData((previousFormData) => ({
    ...previousFormData,
    [name]: value,
  }));

  if (name !== "category") {
    const fieldName =
      name as keyof ProductFormErrors;

    setErrors((previousErrors) => {
      if (!previousErrors[fieldName]) {
        return previousErrors;
      }

      return {
        ...previousErrors,
        [fieldName]: undefined,
      };
    });
  }
}

   function validateForm(){
    const newErrors:ProductFormErrors={};
    
    if(!formData.name.trim()){
      newErrors.name="Product name is required"
    }

    if(!formData.sku.trim()){
      newErrors.sku=
      "SKU is required.";
    }

    if(formData.price===""){
      newErrors.price=
      "Price is required.";
    }else if (Number(formData.price)<=0){
      newErrors.price=
      "Price must be greater than zero";
    }

    if(formData.stock===""){
      newErrors.stock=
      "Stock is required.";
    }else if (Number(formData.stock)<0){
      newErrors.stock="Stock cannot be negative.";
    }else if(
      !Number.isInteger(Number(formData.stock))
    ){
      newErrors.stock="Stock must be a whole number.";
    }

    if(formData.minimumStock===""){
      newErrors.minimumStock=
      "Minimum stock is required.";
    } else if (
      Number(formData.minimumStock)<0
    ){
      newErrors.minimumStock=
      "Minimum stock cannot be negative.";
    }else if (
      !Number.isInteger(
        Number(formData.minimumStock)
      )
    ){
      newErrors.minimumStock=
      "Minimum stock must be a whole number.";
    }
    setErrors(newErrors);

    return Object.keys(newErrors).length===0;
  }

  function handleSubmit(
    event:SubmitEvent<HTMLFormElement>
  ){
    event.preventDefault();

    const isFormValid=validateForm();

    if(!isFormValid){
      return;
    }

    const newProduct:NewProduct={
      name:formData.name.trim(),
      sku:formData.sku.trim(),
      category:formData.category,
      price:Number(formData.price),
      stock:Number(formData.stock),
      minimumStock:Number(formData.minimumStock)
    };

    if(isEditMode&&productId){
      onUpdateProduct(
        productId,
        newProduct
      );
    }else{
        onAddProduct(newProduct)
      }
    
    
    navigate("/products");
  }

 function getInputClasses(
  hasError: boolean
) {
  const baseClasses = [
    "w-full rounded-lg",
    "border px-3 py-2",
    "text-sm text-slate-900",
    "outline-none",
    "focus:ring-2",
  ].join(" ");

  const stateClasses = hasError
    ? [
        "border-red-500",
        "focus:border-red-500",
        "focus:ring-red-100",
      ].join(" ")
    : [
        "border-slate-300",
        "focus:border-blue-500",
        "focus:ring-blue-100",
      ].join(" ");

  return [
    baseClasses,
    stateClasses,
  ].join(" ");
}

      if (
        isEditMode &&
        !productToEdit
      ) {
        return (
          <section>
            <div
              className="rounded-xl border
                border-red-200 bg-red-50
                px-6 py-8"
            >
              <h1
                className="text-xl font-semibold
                  text-red-800"
              >
                Product not found
              </h1>

              <p
                className="mt-2 text-sm
                  text-red-700"
              >
                The product you are trying to
                edit does not exist or may have
                been deleted.
              </p>

              <Link
                to="/products"
                className="mt-5 inline-flex
                  rounded-lg bg-slate-900
                  px-4 py-2 text-sm
                  font-medium text-white
                  hover:bg-slate-800"
              >
                Back to products
              </Link>
            </div>
          </section>
        );
      }

  return (
      <div className="space-y-6">
        <div>
         <h1 className="text-2xl font-bold text-slate-900">
          {isEditMode
          ?"Edit product"
          :"Add product"
          }
         </h1>
         <p className="mt-1 text-sm text-slate-500">
          {isEditMode
          ?"Update the product information."
          :"Add a new product to the inventory."
          }
         </p>
        </div>
        <form
        onSubmit={handleSubmit}
        noValidate
         className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="grid gap-5 md:grid-cols-2">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-700">
                Product name
              </label>
              <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              aria-invalid={Boolean(errors.name)}
              aria-describedby={
                errors.name?"name-error":undefined
              }
              className={getInputClasses(Boolean(errors.name))}
              />
               {errors.name&&(
                <p id="name-error" className="mt-1 text-sm text-red-600">
                  {errors.name}
                </p>
              )}
            </div>
             <div>
              <label htmlFor="sku" className="mb-2 block text-sm font-medium text-slate-700">
                SKU
              </label>
              <input
              id="sku"
              name="sku"
              type="text"
              value={formData.sku}
              onChange={handleChange}
               aria-describedby={
                errors.sku?"sku-error":undefined
              }
              aria-invalid={Boolean(errors.sku)}
              className={getInputClasses(
              Boolean(errors.sku)
              )}
              />
              {errors.sku && (
              <p
                id="sku-error"
                className="mt-1 text-sm
                  text-red-600"
              >
                {errors.sku}
              </p>
            )}
            </div>
            <div>
              <label htmlFor="category"
              className="mb-2 block text-sm font-medium text-slate-700">
                Category
              </label>

              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full rounded-lg
                  border border-slate-300
                  bg-white px-3 py-2
                  text-sm text-slate-900
                  outline-none
                  focus:border-blue-500
                  focus:ring-2 focus:ring-blue-100"
              >
                <option value="electronics">
                  Electronics
                </option>

                <option value="accessories">
                  Accessories
                </option>

                <option value="office">
                  Office
                </option>
              </select>
            </div>
            <div>
              <label htmlFor="price" className="mb-2 block text-sm font-medium text-slate-700">
              Price
              </label>
              <input id="price" name="price" type="number" min="0" step="0.01" value={formData.price} 
              onChange={handleChange}
              aria-describedby={
                errors.price?"price-error":undefined
              }
              aria-invalid={Boolean(errors.price)}
              className={getInputClasses(
              Boolean(errors.price)
              )}
              />
              {errors.price&&(
                <p id="price-error" className="mt-1 text-sm text-red-600">
                  {errors.price}
                </p>
              )}
            </div>
            <div>
              <label htmlFor="stock"
              className="mb-2 block text-sm font-medium text-slate-700"
              >
                Stock
              </label>
              <input
               id="stock"
               name="stock"
               type="number"
               min="0"
               step="1"
               value={formData.stock}
               onChange={handleChange}
               aria-invalid={Boolean(errors.stock)}
                aria-describedby={
                errors.stock?"stock-error":undefined
              }
              className={getInputClasses(
              Boolean(errors.stock)
              )}
              />
              {errors.stock && (
                <p
                  id="stock-error"
                  className="mt-1 text-sm
                    text-red-600"
                >
                  {errors.stock}
                </p>
              )}
            </div>
            <div>
              <label
                htmlFor="minimumStock"
                className="mb-2 block
                  text-sm font-medium
                  text-slate-700"
              >
                Minimum stock
              </label>

              <input
                id="minimumStock"
                name="minimumStock"
                type="number"
                min="0"
                step="1"
                value={formData.minimumStock}
                onChange={handleChange}
                aria-invalid={Boolean(errors.minimumStock)}
                 aria-describedby={
                errors.minimumStock?"minimum-stock-error":undefined
              }
               className={getInputClasses(
              Boolean(errors.minimumStock)
              )}
              />
              {errors.minimumStock && (
                <p
                  id="minimum-stock-error"
                  className="mt-1 text-sm
                    text-red-600"
                >
                  {errors.minimumStock}
                </p>
              )}
           </div>
          </div>
            <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  className="rounded-lg w-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white
                    transition hover:bg-blue-700 sm:w-auto"
                >
                  {
                    isEditMode?
                    "Save changes":
                    "Add Product"
                  }
                </button>
                </div>
        </form>
      </div>
  );
}