import { type StateCreator } from 'zustand';
import type { Order, Orders, OrdersProducts } from '../types';
import {  getOrderById,getOrderProductsById, getOrders } from '../api/OrdersAPI';
import { getUserIdFromToken } from '../utils/jwt';

export type OrdersType = {
    orders: Orders;
    ordersProducts: OrdersProducts;
    selectedOrderId: Order['id'];
    order: Order;
    selectOrder: (order_id: Order['id']) => void;
    fetchOrders: () => Promise<void>;
    fetchOrdersProducts: (order_id: Order['id']) => Promise<void>;
    fetchOrder: () => Promise<void>;
}

export const createOrdersStore : StateCreator<OrdersType> = (set, get) => ({
    orders: [],
    ordersProducts: [],
    selectedOrderId: 0,
    order: {} as Order,
    selectOrder: (order_id) => {
        const orderId = order_id;
        set({ selectedOrderId: orderId });
    },
    fetchOrders: async () => {
        const user_id = getUserIdFromToken();        
        if (!user_id) {
        return;
        }
        const orders = await getOrders(user_id);
        set({ orders });
        
    },
    fetchOrdersProducts: async (order_id) => {
        const ordersProducts = await getOrderProductsById(order_id);
        set({ordersProducts});
    },
    fetchOrder: async () => {
        const order = await getOrderById(get().selectedOrderId);
        set({
            order
        })
    }
})

