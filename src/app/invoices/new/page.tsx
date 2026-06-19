'use client';

import { useState } from 'react';
import { useCreateInvoice } from '../../../hooks/useApi';
import { useAppStore } from '../../../store/appStore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreateInvoicePage() {
  const router = useRouter();
  const merchantId = useAppStore(state => state.currentMerchantId);
  const { mutate: createInvoice, isPending } = useCreateInvoice();

  const [formData, setFormData] = useState({
    customerWallet: '',
    amount: '',
    token: 'USDC',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createInvoice(
      {
        merchantId,
        customerWallet: formData.customerWallet,
        amount: Number(formData.amount),
        token: formData.token
      },
      {
        onSuccess: () => {
          router.push('/invoices');
        }
      }
    );
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Link href="/invoices" className="text-gray-500 hover:text-gray-900">&larr; Back</Link>
        <h1 className="text-3xl font-bold text-gray-900">Create Invoice</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Customer Wallet Address</label>
          <input 
            type="text" 
            required
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={formData.customerWallet}
            onChange={e => setFormData({...formData, customerWallet: e.target.value})}
            placeholder="0x..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Amount</label>
          <input 
            type="number" 
            required
            step="0.000001"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={formData.amount}
            onChange={e => setFormData({...formData, amount: e.target.value})}
            placeholder="100.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Token</label>
          <select 
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
            value={formData.token}
            onChange={e => setFormData({...formData, token: e.target.value})}
          >
            <option value="USDC">USDC</option>
            <option value="USDT">USDT</option>
            <option value="ETH">ETH</option>
            <option value="BTC">BTC</option>
          </select>
        </div>

        <div className="pt-4">
          <button 
            type="submit" 
            disabled={isPending}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-blue-400"
          >
            {isPending ? 'Creating...' : 'Create Invoice'}
          </button>
        </div>
      </form>
    </div>
  );
}
