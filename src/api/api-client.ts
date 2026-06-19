import axios from 'axios';

// API Gateway URL
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const invoiceApi = {
  getInvoices: async () => {
    const res = await apiClient.get('/invoices');
    return res.data;
  },
  getInvoice: async (id: string) => {
    const res = await apiClient.get(`/invoices/${id}`);
    return res.data;
  },
  createInvoice: async (data: any) => {
    const res = await apiClient.post('/invoices', data);
    return res.data;
  },
  updateInvoice: async (id: string, data: any) => {
    const res = await apiClient.patch(`/invoices/${id}`, data);
    return res.data;
  },
  deleteInvoice: async (id: string) => {
    const res = await apiClient.delete(`/invoices/${id}`);
    return res.data;
  }
};

export const paymentApi = {
  getPayments: async () => {
    const res = await apiClient.get('/payments');
    return res.data;
  },
  getPayment: async (id: string) => {
    const res = await apiClient.get(`/payments/${id}`);
    return res.data;
  },
  createPayment: async (data: any) => {
    const res = await apiClient.post('/payments', data);
    return res.data;
  }
};
