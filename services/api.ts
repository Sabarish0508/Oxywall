import axios, { AxiosError } from 'axios';
import {
  AdminDashboardData,
  AuthResponse,
  BookingResponse,
  BookingStatus,
  CalculatorEstimate,
  CustomerDashboardData,
  MossProduct,
  UserSummary,
} from '../types';

export const API_BASE_URL = 'http://localhost:8080/api';
export const TOKEN_STORAGE_KEY = 'oxywall_token';

export const IMAGE_ASSETS = {
  heroWall: 'https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?auto=format&fit=crop&q=80&w=1600',
  naturalWall: 'https://images.unsplash.com/photo-1647629317743-5b16c8848762?auto=format&fit=crop&q=80&w=1000',
  artificialWall: 'https://plus.unsplash.com/premium_photo-1676321046694-a9ca1b6d4182?auto=format&fit=crop&q=80&w=1000',
  mossWall: 'https://images.unsplash.com/photo-1525498128493-380d1990a112?auto=format&fit=crop&q=80&w=1000',
  smartIrrigation: 'https://images.unsplash.com/photo-1523301343968-6a6ebf63c672?auto=format&fit=crop&q=80&w=1000',
  officeLivingWall: 'https://images.unsplash.com/photo-1693164533881-b8b49395b00c?auto=format&fit=crop&q=80&w=1000',
  corporateFacade: 'https://images.unsplash.com/photo-1591955506264-3f5a6834570a?auto=format&fit=crop&q=80&w=1000',
  modernOffice: 'https://images.unsplash.com/photo-1765371513276-a74f1ecbcf7d?auto=format&fit=crop&q=80&w=1000',
  commercialLounge: 'https://images.unsplash.com/photo-1762928289633-c1565bc92931?auto=format&fit=crop&q=80&w=1000',
  botanicalGreenhouse: 'https://plus.unsplash.com/premium_photo-1679428402040-e3c93439ec13?auto=format&fit=crop&q=80&w=1000',
  concreteBefore: 'https://images.unsplash.com/photo-1738602869104-82628d723542?auto=format&fit=crop&q=80&w=1000',
  snakePlant: 'https://images.unsplash.com/photo-1616140588166-36766e9652cd?auto=format&fit=crop&q=80&w=800',
  peaceLily: 'https://images.unsplash.com/photo-1712033521151-1d7be4ece240?auto=format&fit=crop&q=80&w=800',
  indoorFoliage: 'https://images.unsplash.com/photo-1599422314077-f4dfdaa4cd09?auto=format&fit=crop&q=80&w=800',
  pottedStudio: 'https://plus.unsplash.com/premium_photo-1673203734665-0a534c043b7f?auto=format&fit=crop&q=80&w=800',
};

export const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_STORAGE_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: AxiosError<any>) => {
    if (error.response?.status === 401 && !error.config?.url?.includes('/auth/login')) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      window.dispatchEvent(new CustomEvent('oxywall:unauthorized'));
    }
    return Promise.reject(error);
  }
);

export function extractApiError(error: unknown, fallback = 'Request failed. Please try again.'): string {
  if (axios.isAxiosError(error)) {
    const data = error.response?.data as any;
    if (data?.validationErrors && typeof data.validationErrors === 'object') {
      const firstError = Object.values(data.validationErrors)[0];
      if (typeof firstError === 'string' && firstError.trim()) {
        return firstError;
      }
    }
    if (typeof data?.message === 'string' && data.message.trim()) {
      return data.message;
    }
    if (error.code === 'ERR_NETWORK') {
      return 'Unable to connect to the OxyWall backend server at http://localhost:8080.';
    }
  }
  return fallback;
}

export const authApi = {
  register: (payload: {
    fullName: string;
    email: string;
    phoneNumber: string;
    password: string;
    confirmPassword: string;
  }) => api.post<AuthResponse>('/auth/register', payload).then((r) => r.data),

  login: (payload: { email: string; password: string }) =>
    api.post<AuthResponse>('/auth/login', payload).then((r) => r.data),

  me: () => api.get<UserSummary>('/auth/me').then((r) => r.data),
};

export const productApi = {
  getAvailable: () => api.get<MossProduct[]>('/products').then((r) => r.data),
  getById: (id: number) => api.get<MossProduct>(`/products/${id}`).then((r) => r.data),
};

export const calculatorApi = {
  estimate: (payload: { productId: number; width: number; height: number; setting?: string }) =>
    api.post<CalculatorEstimate>('/calculator/estimate', payload).then((r) => r.data),
};

export const bookingApi = {
  create: (payload: {
    productId: number;
    wallWidth: number;
    wallHeight: number;
    installationAddress: string;
    city: string;
    state: string;
    postalCode: string;
    contactPhone: string;
    preferredInstallationDate: string;
    additionalRequirements?: string;
  }) => api.post<BookingResponse>('/bookings', payload).then((r) => r.data),

  getMyBookings: () => api.get<BookingResponse[]>('/bookings/my').then((r) => r.data),
  getById: (id: number) => api.get<BookingResponse>(`/bookings/${id}`).then((r) => r.data),
  cancel: (id: number) => api.patch<BookingResponse>(`/bookings/${id}/cancel`).then((r) => r.data),
};

export const customerApi = {
  getDashboard: () => api.get<CustomerDashboardData>('/customer/dashboard').then((r) => r.data),
};

export const adminApi = {
  getDashboard: () => api.get<AdminDashboardData>('/admin/dashboard').then((r) => r.data),
  getBookings: (status?: BookingStatus) =>
    api
      .get<BookingResponse[]>('/admin/bookings', { params: status ? { status } : undefined })
      .then((r) => r.data),
  updateBookingStatus: (id: number, status: BookingStatus, adminRemarks?: string) =>
    api
      .patch<BookingResponse>(`/admin/bookings/${id}/status`, { status, adminRemarks })
      .then((r) => r.data),
  getAllProducts: () => api.get<MossProduct[]>('/admin/products').then((r) => r.data),
  createProduct: (payload: Omit<MossProduct, 'id' | 'createdAt' | 'updatedAt'>) =>
    api.post<MossProduct>('/admin/products', payload).then((r) => r.data),
  updateProduct: (id: number, payload: Omit<MossProduct, 'id' | 'createdAt' | 'updatedAt'>) =>
    api.put<MossProduct>(`/admin/products/${id}`, payload).then((r) => r.data),
  deleteProduct: (id: number) => api.delete(`/admin/products/${id}`),
  updateProductAvailability: (id: number, available: boolean) =>
    api.patch<MossProduct>(`/admin/products/${id}/availability`, { available }).then((r) => r.data),
};

export const publicApi = {
  getServices: () => api.get('/services').then((r) => r.data),
  getProjects: () => api.get('/projects').then((r) => r.data),
};
