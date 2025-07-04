import api from "../lib/axios";
import { isAxiosError } from "axios";
import { productsAPIResponse, productSchema, type Product, type ProductCreateForm } from "../types";
import { getAuthToken } from "../utils/jwt";

export async function getProducts() {
    try {
        const url = '/products/';
        const {data} = await api.get(url);        
        const result = productsAPIResponse.safeParse(data);
        if (result.success) {
            return result.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }  
}

export async function getProductById(id:Product['id']) {
    try {
        const url = `/products/${id}`;
        const {data} = await api.get(url);
        const result = productSchema.safeParse(data);
        if (result.success) {
            return result.data;
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }
}

export async function createProduct(formData: ProductCreateForm) {
    try { 
        const token = getAuthToken();
        if (!token) throw new Error('No autenticado');
        const url = '/products/';
        const {data} = await api.post(url, formData ,{
            headers: {
                Authorization: `Bearer ${token}`,
              },
        });
        return data;
        
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }  
}

export async function editProduct(id : Product['id'], formData: ProductCreateForm) {
    try { 
        const token = getAuthToken();
        if (!token) throw new Error('No autenticado');
        const url = `/products/${id}/`;
        const {data} = await api.put(url, formData ,{
            headers: {
                Authorization: `Bearer ${token}`,
              },
        });
        return data;
        
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }  
}

export async function deleteProduct(id: Product['id']) {
    try { 

        const token = getAuthToken();
        if (!token) throw new Error('No autenticado');
        const url = `/products/${id}/`;;
        const {data} = await api.delete(url,{
            headers: {
                Authorization: `Bearer ${token}`,
              },
        });
        return data;
        
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }  
}