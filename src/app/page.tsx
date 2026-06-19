'use client';

import { useInvoices, usePayments } from '../hooks/useApi';
import Link from 'next/link';

export default function Dashboard() {
  const { data: invoices, isLoading: isLoadingInvoices } = useInvoices();
  const { data: payments, isLoading: isLoadingPayments } = usePayments();

  if (isLoadingInvoices || isLoadingPayments) {
    return <div className="p-8 text-center text-gray-500">Loading dashboard...</div>;
  }

  const totalInvoices = invoices?.length || 0;
  const totalPayments = payments?.length || 0;
  const completedPayments = payments?.filter((p: any) => p.status === 'COMPLETED').length || 0;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <div className="space-x-4">
          <Link href="/invoices/new" className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 shadow-sm transition">
            Create Invoice
          </Link>
          <Link href="/payments/new" className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 shadow-sm transition">
            Create Payment
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Invoices</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{totalInvoices}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Total Payments</h3>
          <p className="text-3xl font-bold text-gray-900 mt-2">{totalPayments}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <h3 className="text-gray-500 text-sm font-medium">Completed Payments</h3>
          <p className="text-3xl font-bold text-green-600 mt-2">{completedPayments}</p>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h2 className="text-xl font-bold mb-4">Recent Activity</h2>
        <p className="text-gray-500">No recent activity to display.</p>
      </div>
    </div>
  );
}
