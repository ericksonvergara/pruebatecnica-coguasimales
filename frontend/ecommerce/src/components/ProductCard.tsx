import type { Product } from "../types";
import { useAppStore } from "../store/useAppStore";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useEffect } from "react";
import { deleteProduct } from "../api/ProductsAPI";

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  //Mostrar detalles del producto
  const selectProduct = useAppStore((state) => state.selectProduct);
  const addToCart = useAppStore((state) => state.addToCart);
  const setUser = useAppStore((state) => state.setUser);
  useEffect(() => {
    setUser();
  }, []);
  const user = useAppStore((state) => state.user);

  const handleClick = () => {
    addToCart(product);
    toast.success("Producto agregado al carrito");
  };
  const handleClickDelete = () => {
    deleteProduct(product.id)
      .then(() => {
        toast.info("Producto eliminado correctamente");
        setTimeout(() => {
          window.location.reload();
        }, 1000);
      })
      .catch((error) => {
        toast.error(`Error al eliminar el producto: ${error}`);
      });
  };
  return (
    <div className="bg-white border-0 shadow-2xl w-xs rounded-xl">
      <div className="p-5">
        <h2 className="text-xl truncate font-black text-center">
          {product.name}
        </h2>
        <div className="flex justify-around mt-2">
          <p className="text-gray-600 text-l">Precio: ${product.price}</p>
          <span>Stock: {product.stock}</span>
        </div>
        <div className="flex justify-around">
          {user.is_staff ? (
            <>
              <button
                type="button"
                className="bg-blue-950 hover:bg-blue-900 mt-5 px-5 rounded-xl py-1  text-white text-l transition duration-300 ease-in-out cursor-pointer"
                onClick={() => selectProduct(product.id)}
              >
                <Link
                  to={`/products/product/`}
                  className="flex w-full justify-center"
                >
                  Editar
                </Link>
              </button>
              <button
                type="button"
                className="bg-red-800 hover:bg-red-600 mt-5 px-5 rounded-xl py-1  text-white text-l transition duration-300 ease-in-out cursor-pointer"
                onClick={handleClickDelete}
              >
                Eliminar
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className="bg-blue-950 hover:bg-blue-900 mt-5 px-5 rounded-xl py-1  text-white text-l transition duration-300 ease-in-out cursor-pointer"
                onClick={() => selectProduct(product.id)}
              >
                <Link
                  to={`/products/${product.id}`}
                  className="flex w-full justify-center"
                >
                  Ver más
                </Link>
              </button>
              <button
                type="button"
                className="bg-blue-950 hover:bg-blue-900 mt-5 px-5 rounded-xl py-1  text-white text-l transition duration-300 ease-in-out cursor-pointer"
                onClick={handleClick}
              >
                Agregar
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
