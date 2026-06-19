'use client';

import { useState } from 'react';
import { useCreatePayment } from '../../../hooks/useApi';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

export default function CreatePaymentPage() {
  const router = useRouter();
  const { mutate: createPayment, isPending } = useCreatePayment();

  const [formData, setFormData] = useState({
    invoiceId: '',
    payerWallet: '',
    amount: '',
    token: 'USDC',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createPayment(
      {
        invoiceId: formData.invoiceId,
        payerWallet: formData.payerWallet,
        amount: Number(formData.amount),
        token: formData.token
      },
      {
        onSuccess: () => {
          router.push('/payments');
        }
      }
    );
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Link href="/payments" className="text-gray-500 hover:text-gray-900">&larr; Back</Link>
        <h1 className="text-3xl font-bold text-gray-900">Process Payment</h1>
      </div>

      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700">Invoice ID</label>
          <input 
            type="text" 
            required
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
            value={formData.invoiceId}
            onChange={e => setFormData({...formData, invoiceId: e.target.value})}
            placeholder="60d5ecb..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Payer Wallet Address</label>
          <input 
            type="text" 
            required
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
            value={formData.payerWallet}
            onChange={e => setFormData({...formData, payerWallet: e.target.value})}
            placeholder="0x..."
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Amount</label>
          <input 
            type="number" 
            required
            step="0.000001"
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
            value={formData.amount}
            onChange={e => setFormData({...formData, amount: e.target.value})}
            placeholder="100.00"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700">Token</label>
          <select 
            className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 shadow-sm focus:border-green-500 focus:outline-none focus:ring-1 focus:ring-green-500"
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
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:bg-green-400"
          >
            {isPending ? 'Processing...' : 'Submit Payment'}
          </button>
        </div>
      </form>
    </div>
  );
}
