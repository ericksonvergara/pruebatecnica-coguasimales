import React from "react";
import { useAppStore } from "../../store/useAppStore";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";

export default function ProductDetail() {
  const selectedProduct = useAppStore((state) => state.selectedProduct);
  //Agregar porducto al carrito
  const addToCart = useAppStore((state) => state.addToCart);
  // Manejo de click en el botón de agregar al carrito y mostrar notificación
  const handleClick = () => {
    addToCart(selectedProduct);
    toast.success("Producto agregado al carrito");
  };
  return (
    <>
      <nav className="text-gray-800 text-lg  hover:font-bold">
        <Link to={"/products/"}>Volver a productos..</Link>
      </nav>
      <div className="md:flex gap-20 mt-5">
        <div className="w-sm h-96 bg-amber-200 mx-auto md:mx-0"></div>
        <div className="flex flex-col gap-10">
          <h3 className="text-4xl font-bold text-gray-700">
            {selectedProduct.name}
          </h3>
          <p className="text-4xl ">Precio: ${selectedProduct.price}</p>
          <p className="text-2xl">{selectedProduct.description}</p>
          <p>Unidades disponibles: {selectedProduct.stock}</p>
          <button
            type="button"
            className="bg-blue-950 hover:bg-blue-900 mt-5 px-5 rounded-xl py-1  text-white text-l transition duration-300 ease-in-out cursor-pointer"
            onClick={handleClick}
          >
            Agregar a carrito
          </button>
        </div>
      </div>
    </>
  );
}
