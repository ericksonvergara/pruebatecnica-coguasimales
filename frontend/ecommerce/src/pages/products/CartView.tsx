import { useMemo } from "react";
import CartDetailsProduct from "../../components/CartDetailsProduct";
import { useAppStore } from "../../store/useAppStore";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const cart = useAppStore((state) => state.cart);
  const createOrder = useAppStore((state) => state.createOrder);
  const order = useAppStore((state) => state.order);
  const cartConfirm = useAppStore((state) => state.cartConfirm);
  const navigate = useNavigate();
  const total = useMemo(
    () =>
      cart.reduce(
        (total, item) => total + item.quantity * Number(item.price),
        0
      ),
    [cart]
  );
  const handleConfirm = async () => {
    await createOrder();
    if (!order) {
      toast.error("No se ha generado ninguna orden.");
      return;
    } else {
      console.log("Confirmando pedido...", order.id);

      cartConfirm();
      toast.success("Orden generada correctamente");
      navigate(`/orders/`);
    }
  };
  return (
    <>
      <h3 className="text-center mb-5 text-3xl font-black text-gray-800">
        Mi carrito
      </h3>
      <div className="md:grid grid-cols-5 shadow py-2 border-b border-gray-300 bg-white place-items-center hidden">
        <p className="text-xl font-bold text-gray-900">Título</p>
        <p className="text-xl font-bold text-gray-900">Precio unidad</p>
        <p className="text-xl font-bold text-gray-900">Cantidad</p>
        <p className="text-xl font-bold text-gray-900">Subtotal</p>
        <p className="text-xl font-bold text-gray-900">Eliminar</p>
      </div>
      {cart.length === 0 ? (
        <p className="text-center">No has agregado productos aún</p>
      ) : (
        <div className="md:overflow-scroll">
          {cart.map((item) => (
            <CartDetailsProduct key={item.id} item={item} />
          ))}
        </div>
      )}
      <div className="md:flex md:flex-row justify-end md:gap-20 flex flex-col place-items-center">
        <p className="md:text-2xl text-xl font-bold text-blue-950 mt-5 md:text-right text-center">
          Total a pagar $ {total}
        </p>
        <button
          type="button"
          className="bg-blue-950 hover:bg-blue-900 mt-5 px-5 rounded-xl py-1  text-white text-xl transition duration-300 ease-in-out cursor-pointer"
          onClick={handleConfirm}
        >
          Confirmar pedido
        </button>
      </div>
    </>
  );
}
