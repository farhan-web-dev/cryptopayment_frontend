import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../services/api';

// Fetch Invoices
export const useInvoices = (page = 1, limit = 10, status = 'ALL') => {
  return useQuery({
    queryKey: ['invoices', page, limit, status],
    queryFn: async () => {
      const params: any = { page, limit };
      if (status !== 'ALL') params.status = status;
      const { data } = await api.get('/invoices', { params });
      return data;
    },
  });
};

// Fetch Single Invoice
export const useInvoice = (id: string) => {
  return useQuery({
    queryKey: ['invoice', id],
    queryFn: async () => {
      const { data } = await api.get(`/invoices/${id}`);
      return data.data;
    },
    enabled: !!id,
  });
};

// Create Invoice
export const useCreateInvoice = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (invoiceData: any) => {
      const { data } = await api.post('/invoices', invoiceData);
      return data.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['invoices'] });
      queryClient.invalidateQueries({ queryKey: ['invoiceStats'] });
    },
  });
};

// Fetch Invoice Stats
export const useInvoiceStats = () => {
  return useQuery({
    queryKey: ['invoiceStats'],
    queryFn: async () => {
      const { data } = await api.get('/invoices/stats');
      return data.data;
    },
  });
};
