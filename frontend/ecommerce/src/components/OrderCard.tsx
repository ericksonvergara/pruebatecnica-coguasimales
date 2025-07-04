import { Link } from "react-router-dom";
import type { Order } from "../types";
import formatDate from "../utils/formatDate";
import { useAppStore } from "../store/useAppStore";

type OrderCardProps = {
  order: Order;
};

export default function OrderCard({ order }: OrderCardProps) {
  const selectOrder = useAppStore((state) => state.selectOrder);
  return (
    <div className="bg-white border-0 shadow-2xl w-xs rounded-xl">
      <div className="p-5">
        <h2 className="text-xl truncate font-black text-center">
          Orden #{order.id}
        </h2>
        <div className="flex justify-between mt-2">
          <p className="text-gray-600 text-l">Total: ${order.total_price}</p>
          <span>Fecha: {formatDate(order.created_at)}</span>
        </div>
        <button
          type="button"
          className="bg-blue-950 hover:bg-blue-900 mt-5 px-5 w-full rounded-xl py-1  text-white text-l transition duration-300 ease-in-out cursor-pointer"
          onClick={() => selectOrder(order.id)}
        >
          <Link
            to={`/orders/${order.id}`}
            className="flex w-full justify-center"
          >
            Ver Detalles
          </Link>
        </button>
      </div>
    </div>
  );
}
