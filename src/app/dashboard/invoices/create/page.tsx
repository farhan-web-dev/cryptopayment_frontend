'use client';

import { useCreateInvoice } from '@/hooks/useInvoices';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { ArrowLeft, Wallet, DollarSign, Calendar, FileText, Check, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function CreateInvoicePage() {
  const router = useRouter();
  const createInvoice = useCreateInvoice();
  const [formData, setFormData] = useState({
    customerWallet: '',
    amount: '',
    token: 'USDC',
    invoiceType: 'PREPAID',
    description: '',
    dueDate: '',
  });
  
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    try {
      await createInvoice.mutateAsync({
        ...formData,
        amount: Number(formData.amount),
        dueDate: new Date(formData.dueDate).toISOString(),
      });
      router.push('/dashboard/invoices');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create invoice');
    }
  };

  return (
    <div className="max-w-3xl mx-auto animate-in fade-in duration-500">
      <div className="flex items-center gap-4 mb-8">
        <Link 
          href="/dashboard/invoices" 
          className="p-2 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors shadow-sm"
        >
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div>
          <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Create Invoice</h2>
          <p className="text-gray-500 mt-1">Generate a new crypto payment request.</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-red-700 rounded-xl border border-red-200 flex items-center gap-3">
              <div className="w-2 h-2 rounded-full bg-red-500" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Customer Wallet */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Wallet className="w-4 h-4 text-gray-400" />
                  Customer Wallet Address
                </label>
                <input
                  type="text"
                  required
                  placeholder="0x..."
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-mono text-sm"
                  value={formData.customerWallet}
                  onChange={e => setFormData({ ...formData, customerWallet: e.target.value })}
                />
              </div>

              {/* Amount */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <DollarSign className="w-4 h-4 text-gray-400" />
                  Amount
                </label>
                <div className="relative">
                  <input
                    type="number"
                    step="0.000001"
                    min="0"
                    required
                    placeholder="0.00"
                    className="w-full pl-4 pr-20 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all font-mono"
                    value={formData.amount}
                    onChange={e => setFormData({ ...formData, amount: e.target.value })}
                  />
                  <div className="absolute inset-y-0 right-0 flex items-center">
                    <select
                      className="h-full py-0 pl-2 pr-8 bg-transparent border-transparent text-gray-500 font-medium focus:ring-0 rounded-xl text-sm"
                      value={formData.token}
                      onChange={e => setFormData({ ...formData, token: e.target.value })}
                    >
                      <option>USDC</option>
                      <option>USDT</option>
                      <option>ETH</option>
                      <option>ARB</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Invoice Type */}
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-400" />
                  Invoice Type
                </label>
                <select
                  required
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  value={formData.invoiceType}
                  onChange={e => setFormData({ ...formData, invoiceType: e.target.value })}
                >
                  <option value="PREPAID">Prepaid</option>
                  <option value="POSTPAID">Postpaid</option>
                  <option value="RECURRING">Recurring</option>
                </select>
              </div>

              {/* Due Date */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  Due Date
                </label>
                <input
                  type="datetime-local"
                  required
                  className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
                  value={formData.dueDate}
                  onChange={e => setFormData({ ...formData, dueDate: e.target.value })}
                />
              </div>

              {/* Description */}
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-medium text-gray-700 flex items-center gap-2">
                  <FileText className="w-4 h-4 text-gray-400" />
                  Description
                </label>
                <textarea
                  required
                  rows={4}
                  placeholder="Payment for services..."
                  className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all resize-none"
                  value={formData.description}
                  onChange={e => setFormData({ ...formData, description: e.target.value })}
                />
              </div>
            </div>

            <div className="pt-6 border-t border-gray-100 flex justify-end gap-4">
              <Link
                href="/dashboard/invoices"
                className="px-6 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors"
              >
                Cancel
              </Link>
              <button
                type="submit"
                disabled={createInvoice.isPending}
                className="inline-flex items-center gap-2 px-6 py-2.5 bg-blue-600 border border-transparent rounded-xl text-white font-medium hover:bg-blue-700 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-sm shadow-blue-500/20 active:scale-95"
              >
                {createInvoice.isPending ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <Check className="w-5 h-5" />
                )}
                Generate Invoice
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
