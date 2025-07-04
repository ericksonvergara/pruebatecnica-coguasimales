import { useEffect } from "react";
import { useAppStore } from "../../store/useAppStore";
import ProductCard from "../../components/ProductCard";
import { Link } from "react-router-dom";

export default function ProductsView() {
  const fetchProducts = useAppStore((state) => state.fetchProducts);
  const products = useAppStore((state) => state.products);
  const setUser = useAppStore((state) => state.setUser);

  useEffect(() => {
    fetchProducts();
    setUser();
  }, []);
  const user = useAppStore((state) => state.user);

  return (
    <>
      {user?.is_staff && (
        <div className="flex justify-center w-full border-b-1 border-gray-300 ">
          <button
            type="button"
            className="bg-blue-950 hover:bg-blue-900 mb-5 shadow-2xl  px-5 rounded-xl py-1  text-white text-l transition duration-300 ease-in-out cursor-pointer"
          >
            <Link
              to={`/products/product`}
              className="flex w-full justify-center"
            >
              Agregar un nuevo producto
            </Link>
          </button>
        </div>
      )}
      {products.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 place-items-center xl:grid-cols-3 2xl:grid-cols-4 my-5 gap-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <>
          <p className="my-10 text-center text-xl">
            No hay productos disponibles en este momento.
          </p>
        </>
      )}
    </>
  );
}
