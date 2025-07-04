import { use } from 'react';
import { z } from 'zod';

//Auth y users
const authSchema = z.object({
    username: z.string(),
    email: z.string().email(),
    password: z.string(),
})

type Auth = z.infer<typeof authSchema>;
export type UserLoginForm = Pick<Auth, 'username' | 'password'>
export type UserRegisterForm = Pick<Auth, 'username' | 'email' | 'password'>;

const tokenSchema = z.object({
    refresh: z.string(),
    access: z.string(),
})
export type Token = z.infer<typeof tokenSchema>;

//Products
export const productSchema = z.object({
    id: z.number(),
    name: z.string(),
    description: z.string(),
    price: z.string(),
    stock: z.number(),
    created_at: z.string(),
});
export type Product = z.infer<typeof productSchema>;

export const productsAPIResponse = z.array(productSchema)

export type Products = z.infer<typeof productsAPIResponse>;

export type ProductCreateForm = Pick<Product, 'name' | 'description' | 'price' | 'stock'>;

//Orders
export const orderSchema = z.object({
    id: z.number(),
    user: z.number(),
    total_price: z.string(),
    created_at: z.string(),
});
export type Order = z.infer<typeof orderSchema>;

export const ordersAPIResponse = z.array(orderSchema)

export type Orders = z.infer<typeof ordersAPIResponse>;

//Cart
export type CartItem = Pick<Product, 'id' | 'name' | 'price'> & {
    quantity: number,
    subtotal: number,
}
export type CartItems = CartItem[];

//OrdersProducts
export const ordersProductsSchema = z.object({
    id: z.number(),
    order: z.number(),
    product: z.number(),
    unit_price: z.string(),
    quantity: z.number(),
    subtotal: z.string(),
});
export const ordersProductsApiResponse = z.array(ordersProductsSchema);

export type OrderProduct = z.infer<typeof ordersProductsSchema>;
export type OrdersProducts = z.infer<typeof ordersProductsApiResponse>;

//User

export type JwtPayload = {
    user_id: number;
    username?: string;
    email?: string;
    is_staff?: boolean;
}

export const UserSchema = z.object({
    username: z.string(),
    email: z.string(),
    date_joined: z.string(),
    is_staff: z.boolean()   
})
export type User = z.infer<typeof UserSchema>;