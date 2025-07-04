import React from "react";
import type { OrderProduct } from "../types";

type OrderProductDetailsProps = {
  item: OrderProduct;
};

export default function OrderProductDetails({
  item,
}: OrderProductDetailsProps) {
  return (
    <div className="md:grid md:max-h-80  grid-cols-3 shadow hover:bg-gray-200 bg-white  border-b border-gray-300 place-items-center ">
      <p className="text-lx ">{item.product} </p>
      <p className="text-lg text-blue-950 font-black">{item.quantity}</p>
      <p className="text-lg font-black text-gray-700">
        ${item.subtotal}
        <span className="font-normal"></span>
      </p>
    </div>
  );
}
