import { createProductsStore, type ProductsType } from "./useProductsStore"
import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { createOrdersStore, type OrdersType } from "./useOrdersStore";
export const useAppStore = create<ProductsType & OrdersType>()(devtools((...a) => ({
    ...createProductsStore(...a),
    ...createOrdersStore(...a),
    })))