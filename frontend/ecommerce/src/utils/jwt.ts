import { jwtDecode } from 'jwt-decode';
import type { JwtPayload } from '../types';



export const getUserIdFromToken = (): number | null => {
  const token = localStorage.getItem('AUTH_TOKEN_ACCESS');
  if (!token) return null;

  try {
    const decoded = jwtDecode<JwtPayload>(token);
    return decoded.user_id;
  } catch (err) {
    console.error('Error decoding token:', err);
    return null;
  }
};

export const getUserFromToken = (): JwtPayload | null => {
  const token = localStorage.getItem('AUTH_TOKEN_ACCESS');
  if (!token) return null;

  try {
    return jwtDecode<JwtPayload>(token);
  } catch (err) {
    console.error('Error decoding token:', err);
    return null;
  }
};

//Obtener el token de acceso
export const getAuthToken = (): string | null =>
  localStorage.getItem('AUTH_TOKEN_ACCESS');