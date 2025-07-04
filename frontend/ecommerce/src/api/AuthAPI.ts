import api from "../lib/axios";
import { isAxiosError } from "axios";
import { type UserRegisterForm, type UserLoginForm, type Token, type JwtPayload, UserSchema, type User } from "../types";
import { getAuthToken } from "../utils/jwt";

export async function createUserAccount(formData: UserRegisterForm) {
    try {
        const url = '/auth/register/';
        const {data} = await api.post<string>(url, formData);
        return data;
        
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }  
}

export async function loginUser(formData: UserLoginForm) {
    try {
        const url = '/auth/login/';
        const {data}  = await api.post<Token>(url, formData);
        localStorage.setItem('AUTH_TOKEN_ACCESS', data.access);
        localStorage.setItem('AUTH_TOKEN_REFRESH', data.refresh);
        return data;
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }  
}

export async function getUser() {
    try {
        const token = getAuthToken();
        if (!token) throw new Error('No autenticado');

        const url = '/auth/me/';
        const {data}  = await api.get<User>(url, {
            headers: {
                Authorization: `Bearer ${token}`,
              },
        }); 
        const result = UserSchema.safeParse(data);
        if (result.success) {
            return result.data
        }
    } catch (error) {
        if (isAxiosError(error) && error.response) {
            throw new Error(error.response.data.error);
        }
    }  
}


