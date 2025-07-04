import { XCircleIcon, MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import type { CartItem } from "../types";
import { useAppStore } from "../store/useAppStore";
import { useMemo } from "react";

type CartDetailsProductProps = {
  item: CartItem;
};

export default function CartDetailsProduct({ item }: CartDetailsProductProps) {
  const increaseQuantity = useAppStore((state) => state.increaseQuantity);
  const decreaseQuantity = useAppStore((state) => state.decreaseQuantity);
  const removeItem = useAppStore((state) => state.removeItem);
  return (
    <div className="md:grid md:max-h-80  grid-cols-5 shadow hover:bg-gray-200 bg-white  border-b border-gray-300 place-items-center ">
      <p className="text-lx ">{item.name} </p>
      <p className="text-lg text-blue-950 font-black">${item.price}</p>
      <div className="flex gap-5 px-10 py-2 bg-gray-100 w-fit rounded-lg">
        <button type="button" onClick={() => decreaseQuantity(item.id)}>
          <MinusIcon className="h-6 w-6 hover:cursor-pointer" />
        </button>

        <p className="text-lg font-black ">{item.quantity}</p>

        <button type="button" onClick={() => increaseQuantity(item.id)}>
          <PlusIcon className="h-6 w-6 hover:cursor-pointer" />
        </button>
      </div>
      <p className="text-lg font-black text-gray-700">
        ${item.subtotal}
        <span className="font-normal"></span>
      </p>

      <div className="mx-auto md:mx-0">
        <button
          type="button"
          onClick={() => {
            removeItem(item.id);
          }}
        >
          <XCircleIcon className="text-red-600 h-8 w-8 hover:text-red-800 cursor-pointer" />
        </button>
      </div>
    </div>
  );
}
