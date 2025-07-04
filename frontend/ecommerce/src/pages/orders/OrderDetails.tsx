import { useEffect, useState } from "react";
import { useAppStore } from "../../store/useAppStore";
import OrderProductDetails from "../../components/OrderProductDetails";
import { Link } from "react-router-dom";

export default function OrderDetails() {
  const fetchOrdersProducts = useAppStore((state) => state.fetchOrdersProducts);
  const ordersProducts = useAppStore((state) => state.ordersProducts);
  const selectedOrderId = useAppStore((state) => state.selectedOrderId);
  const fetchOrder = useAppStore((state) => state.fetchOrder);

  useEffect(() => {
    fetchOrdersProducts(selectedOrderId);
    fetchOrder();
  }, []);
  const order = useAppStore((state) => state.order);

  return (
    <>
      <h3 className="text-center mb-5 text-3xl font-black text-gray-800">
        Detalles de la Orden # {selectedOrderId}
      </h3>
      <div className="md:grid grid-cols-3 shadow py-2 border-b border-gray-300 bg-white place-items-center hidden">
        <p className="text-xl font-bold text-gray-900">Producto</p>
        <p className="text-xl font-bold text-gray-900">Cantidad</p>
        <p className="text-xl font-bold text-gray-900">Subtotal</p>
      </div>
      {ordersProducts.length === 0 ? (
        <p>No has agregado productos aún</p>
      ) : (
        <div className="md:overflow-scroll">
          {ordersProducts.map((item) => (
            <OrderProductDetails key={item.id} item={item} />
          ))}
        </div>
      )}
      <div className="md:flex md:flex-row justify-end md:gap-20 flex flex-col place-items-center">
        <p className="md:text-2xl text-xl font-bold text-blue-950 mt-5 md:text-right text-center">
          Total $ {order.total_price}
        </p>
        <button
          type="button"
          className="bg-blue-950 hover:bg-blue-900 mt-5 px-5 rounded-xl py-1  text-white text-xl transition duration-300 ease-in-out cursor-pointer"
        >
          <Link to="/orders" className="flex w-full justify-center">
            Volver
          </Link>
        </button>
      </div>
    </>
  );
}
