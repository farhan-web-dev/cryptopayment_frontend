'use client';

import { useInvoice } from '../../../hooks/useApi';
import Link from 'next/link';
import { use } from 'react';

export default function InvoiceDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { data: invoice, isLoading } = useInvoice(resolvedParams.id);

  if (isLoading) return <div className="p-8 text-center text-gray-500">Loading invoice details...</div>;
  if (!invoice) return <div className="p-8 text-center text-gray-500">Invoice not found.</div>;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="flex items-center space-x-4">
        <Link href="/invoices" className="text-gray-500 hover:text-gray-900">&larr; Back to Invoices</Link>
      </div>

      <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-start border-b border-gray-100 pb-6 mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Invoice {invoice.invoiceNumber}</h1>
            <p className="text-sm text-gray-500 mt-1">ID: {invoice._id}</p>
          </div>
          <span className={`px-3 py-1 inline-flex text-sm leading-5 font-semibold rounded-full ${
            invoice.status === 'PAID' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'
          }`}>
            {invoice.status}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-8">
          <div>
            <h3 className="text-sm font-medium text-gray-500">Merchant ID</h3>
            <p className="mt-1 text-lg text-gray-900 font-medium">{invoice.merchantId}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500">Customer Wallet</h3>
            <p className="mt-1 text-lg text-gray-900 font-medium break-all">{invoice.customerWallet}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500">Amount Due</h3>
            <p className="mt-1 text-2xl font-bold text-gray-900">{invoice.amount} {invoice.token}</p>
          </div>
          <div>
            <h3 className="text-sm font-medium text-gray-500">Created At</h3>
            <p className="mt-1 text-lg text-gray-900 font-medium">{new Date(invoice.createdAt).toLocaleString()}</p>
          </div>
        </div>

        {invoice.status !== 'PAID' && (
          <div className="mt-10 pt-6 border-t border-gray-100 flex justify-end">
             {/* Note: This passes the exact invoiceId to the create payment page as a nice UX feature if we used query params, but we'll just link to the payments page for now */}
            <Link href={`/payments/new`} className="px-6 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition">
              Pay Now
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
