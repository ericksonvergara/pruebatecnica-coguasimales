import { Link, useNavigate } from "react-router-dom";
import type { ProductCreateForm } from "../../types";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import { createProduct, editProduct } from "../../api/ProductsAPI";
import { useAppStore } from "../../store/useAppStore";
import { useEffect } from "react";

export default function ProductForm() {
  const navigate = useNavigate();
  const selectedProduct = useAppStore((state) => state.selectedProduct);

  const initialValues: ProductCreateForm = {
    name: "",
    description: "",
    price: "",
    stock: 0,
  };

  const {
    register,
    handleSubmit,
    watch,
    reset,
    setValue,
    formState: { errors },
  } = useForm<ProductCreateForm>({ defaultValues: initialValues });

  useEffect(() => {
    if (selectedProduct.id) {
      setValue("name", selectedProduct.name);
      setValue("description", selectedProduct.description);
      setValue("price", selectedProduct.price.toString());
      setValue("stock", selectedProduct.stock);
    }
  }, [selectedProduct]);

  const handleRegister = async (formData: ProductCreateForm) => {
    try {
      if (selectedProduct.id) {
        await editProduct(selectedProduct.id, formData);
        toast.success("Producto editado correctamente");
        setTimeout(() => {
          navigate("/products/");
          window.location.reload();
        }, 1000);
      } else {
        await createProduct(formData);
        toast.success("Producto creado correctamente");
        setTimeout(() => {
          navigate("/products/");
        }, 1000);
      }
    } catch (error) {
      toast.error("Error al crear el producto. Inténtalo de nuevo.");
    }
  };

  return (
    <>
      <h2 className=" text-center font-bold uppercase text-4xl text-gray-700">
        Producto
      </h2>
      <form
        onSubmit={handleSubmit(handleRegister)}
        className="flex flex-col gap-2 mt-10"
      >
        <input
          className="w-full p-3 border-b border-b-gray-300 "
          placeholder="Nombre de producto"
          {...register("name", {
            required: "El Nombre de producto es obligatorio",
          })}
        />
        <input
          className="w-full p-3 border-b border-b-gray-300"
          placeholder="Descripción del producto"
          {...register("description", {
            required: "Escribe una descripción",
          })}
        />
        <input
          className="w-full p-3 border-b border-b-gray-300"
          type="number"
          placeholder="Precio"
          {...register("price", {
            required: "Escribe un precio",
          })}
        />
        <input
          className="w-full p-3 border-b border-b-gray-300"
          type="number"
          placeholder="stock"
          {...register("stock", {
            required: "Escribe un stock",
          })}
        />
        {errors.name && (
          <p className="text-red-600 text-center">{errors.name.message}</p>
        )}
        {errors.description && (
          <p className="text-red-600 text-center">
            {errors.description.message}
          </p>
        )}
        {errors.price && (
          <p className="text-red-600 text-center">{errors.price.message}</p>
        )}
        {errors.stock && (
          <p className="text-red-600 text-center">{errors.stock.message}</p>
        )}
        <input
          className="bg-blue-950 hover:bg-blue-900 w-full p-3 rounded-2xl text-white font-bold mt-10 text-xl cursor-pointer"
          type="submit"
          value={"Enviar"}
        />
      </form>
    </>
  );
}
