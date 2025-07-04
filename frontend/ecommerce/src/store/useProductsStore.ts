import type {   StateCreator } from 'zustand';
import type {   CartItems, JwtPayload, Order, Product, Products, User } from '../types';
import { getProductById, getProducts } from '../api/ProductsAPI';
import { createOrderAPI, createOrderProduct } from '../api/OrdersAPI';
import { getUserFromToken } from '../utils/jwt';
import { getUser } from '../api/AuthAPI';

export type ProductsType = {
    products: Products;
    selectedProduct: Product;
    cart: CartItems;
    order: Order;
    user: User;
    fetchProducts: () => Promise<void>;
    selectProduct: (product_id:Product['id']) => Promise<void>;
    addToCart: (product: Product) => void;
    increaseQuantity: (product_id: Product['id']) => void;
    decreaseQuantity: (product_id: Product['id']) => void;
    removeItem: (product_id: Product['id']) => void;
    createOrder: () => Promise<void>;
    cartConfirm: () => Promise<void>;
    setUser: () => void;

}

export const createProductsStore : StateCreator<ProductsType> = (set, get) => ({
    products: [],
    selectedProduct: {} as Product,
    cart: [],
    order: {} as Order,
    user: {} as User,
    fetchProducts: async () => {
        const products = await getProducts();
        set({ products });
    },
    selectProduct: async (product_id) => {
        const product = await getProductById(product_id);
        set({ selectedProduct: product });
    },
    addToCart: (product) => {
        const { description, stock, created_at, ...productData } = product;
        let items : CartItems = []
        
        if (get().cart.find(item => item.id === productData.id)) {
            items = get().cart.map(item => item.id === productData.id ? {
                ...item,
                quantity: item.quantity < 10 ? item.quantity + 1 : item.quantity,
                subtotal: (item.quantity + 1) * Number(item.price)
            } : item)
            
        } else {
            items = [...get().cart, { ...productData, quantity: 1, subtotal: 1 * Number(product.price) }]
        }
        set(() => ({
            cart: items
        }))
    },
    increaseQuantity: (product_id) => {
        set((state) => ({
            cart: state.cart.map(item => item.id === product_id ? {
                ...item,
                quantity: item.quantity < 10 ? item.quantity + 1 : item.quantity,
                subtotal: item.quantity < 10 ? (item.quantity + 1) * Number(item.price) : item.subtotal
            } : item)
        }))
    },
    decreaseQuantity: (product_id) => {
        const cart = get().cart.map(item => item.id === product_id ?{
            ...item,
            quantity: item.quantity > 1 ? item.quantity - 1 : item.quantity,
            subtotal: item.quantity > 1 ? (item.quantity - 1) * Number(item.price) : item.subtotal
        }: item)
        set(() => ({
            cart
        }))
    },
    removeItem: (product_id) => {
        const cart = get().cart.filter(item => item.id !== product_id);
        set(() => ({
            cart
        }))
    },
    createOrder: async () => {
        const order = await createOrderAPI();
        set(() => ({
            order
        }))
    },
    cartConfirm: async () => {
        const cart = get().cart;
        for (const item of cart) {
            await createOrderProduct(item.id, get().order.id, item.quantity);
        } 
        set(() => ({
            order: {} as Order,
            cart: [], 
          })); 
    },
    setUser: async () => {
        const user = await getUser();
        console.log(user);
        set(() => ({user}))
    }
})