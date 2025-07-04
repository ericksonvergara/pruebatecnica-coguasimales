import api from "../lib/axios";
import { isAxiosError } from "axios";
import { ordersProductsSchema, ordersProductsApiResponse, ordersAPIResponse, orderSchema, type CartItem, type Order } from "../types";
import { getAuthToken, getUserIdFromToken } from "../utils/jwt";

export async function getOrders(user_id: Order['user']) {
    try {
        const url = `/orders/?user=${user_id}`;
        const {data} = await api.get(url);
        const result = ordersAPIResponse.safeParse(data);
        if (result.success) {
            return result.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }  
}

export async function getOrderProductsById(order_id: Order['id']) {
    try {
        const url = `/orders-products/?order=${order_id}`;
        const {data} = await api.get(url);
        const result = ordersProductsApiResponse.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export async function getOrderById(order_id: Order['id']) {
    try {
        const url = `/orders/${order_id}/`;
        const {data} = await api.get(url);
        const result = orderSchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}


export async function createOrderAPI() {
    try {
        //Obtenemos el user_id del token y el token de autenticación
        const user_id = getUserIdFromToken();        
        if (!user_id) throw new Error('No autenticado');;        
        const token = getAuthToken();
        if (!token) throw new Error('No autenticado');
        
        const url = `/orders/`;
        const {data} = await api.post(url, {user: user_id}, {
            headers: {
                Authorization: `Bearer ${token}`,
              },
        });
        console.log(data);
        
        const result = orderSchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export async function createOrderProduct(product_id : CartItem['id'], order_id: Order['id'], quantity: CartItem['quantity']) {
    try {
        //Obtenemos el token de autenticación
        const token = getAuthToken();
        if (!token) throw new Error('No autenticado');

        const url = `/orders-products/`;
        const {data} = await api.post(url, {product: product_id, order: order_id, quantity}, {
            headers: {
                Authorization: `Bearer ${token}`,
              },
        });
        console.log(data);
        
        const result = ordersProductsSchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }

}