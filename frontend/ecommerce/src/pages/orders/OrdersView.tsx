import { useEffect } from "react";
import { useAppStore } from "../../store/useAppStore";
import OrderCard from "../../components/OrderCard";

export default function OrdersView() {
  const fetchOrders = useAppStore((state) => state.fetchOrders);
  const orders = useAppStore((state) => state.orders);

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <>
      {orders.length ? (
        <div className="grid grid-cols-1 md:grid-cols-2 place-items-center xl:grid-cols-3 2xl:grid-cols-4 my-10 gap-10">
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </div>
      ) : (
        <>
          <p className="my-10 text-center text-xl text-center">
            No tienes niguna orden
          </p>
        </>
      )}
    </>
  );
}
