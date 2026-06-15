'use client';

import { useInvoice } from '@/hooks/useInvoices';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ExternalLink, Copy, CheckCircle2, Clock, XCircle, AlertCircle, FileText, Download } from 'lucide-react';
import { format } from 'date-fns';

const statusColors: Record<string, string> = {
  DRAFT: 'bg-gray-100 text-gray-700 border-gray-200',
  PENDING: 'bg-amber-100 text-amber-700 border-amber-200',
  PAID: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  CANCELLED: 'bg-red-100 text-red-700 border-red-200',
  DISPUTED: 'bg-purple-100 text-purple-700 border-purple-200',
};

const statusIcons: Record<string, React.ReactNode> = {
  DRAFT: <FileText className="w-5 h-5" />,
  PENDING: <Clock className="w-5 h-5" />,
  PAID: <CheckCircle2 className="w-5 h-5" />,
  CANCELLED: <XCircle className="w-5 h-5" />,
  DISPUTED: <AlertCircle className="w-5 h-5" />,
};

export default function InvoiceDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const { data: invoice, isLoading } = useInvoice(id);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!invoice) {
    return (
      <div className="text-center py-12">
        <h3 className="text-xl font-medium text-gray-900">Invoice not found</h3>
        <Link href="/dashboard/invoices" className="text-blue-600 hover:underline mt-2 inline-block">Return to invoices</Link>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in duration-500 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex items-center gap-4">
          <Link 
            href="/dashboard/invoices" 
            className="p-2 bg-white border border-gray-200 rounded-xl text-gray-600 hover:bg-gray-50 transition-colors shadow-sm"
          >
            <ArrowLeft className="w-5 h-5" />
          </Link>
          <div>
            <div className="flex items-center gap-3">
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight">{invoice.invoiceNumber}</h2>
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-semibold border ${statusColors[invoice.status]}`}>
                {statusIcons[invoice.status]}
                {invoice.status}
              </span>
            </div>
            <p className="text-gray-500 mt-1">Created on {format(new Date(invoice.createdAt), 'MMMM dd, yyyy')}</p>
          </div>
        </div>
        
        <button className="inline-flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 rounded-xl text-gray-700 font-medium hover:bg-gray-50 transition-colors shadow-sm">
          <Download className="w-4 h-4" />
          Download PDF
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-lg text-gray-900">Invoice Details</h3>
            </div>
            <div className="p-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Customer Wallet</p>
                  <div className="flex items-center gap-2 bg-gray-50 p-2.5 rounded-lg border border-gray-100 group">
                    <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500"></div>
                    <span className="font-mono text-sm text-gray-700 break-all">{invoice.customerWallet}</span>
                    <button className="opacity-0 group-hover:opacity-100 transition-opacity p-1 hover:bg-gray-200 rounded ml-auto" title="Copy address">
                      <Copy className="w-4 h-4 text-gray-500" />
                    </button>
                  </div>
                </div>
                <div>
                  <p className="text-sm font-medium text-gray-500 mb-1">Due Date</p>
                  <p className="font-medium text-gray-900 bg-gray-50 p-2.5 rounded-lg border border-gray-100 inline-block w-full">
                    {format(new Date(invoice.dueDate), 'MMMM dd, yyyy HH:mm')}
                  </p>
                </div>
                <div className="sm:col-span-2">
                  <p className="text-sm font-medium text-gray-500 mb-1">Description</p>
                  <p className="text-gray-700 bg-gray-50 p-4 rounded-lg border border-gray-100 whitespace-pre-wrap">
                    {invoice.description}
                  </p>
                </div>
              </div>
            </div>
            <div className="p-6 bg-gray-50/50 border-t border-gray-100">
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">Total Amount</span>
                <div className="text-right">
                  <span className="text-3xl font-bold text-gray-900">{invoice.amount}</span>
                  <span className="ml-2 text-lg font-medium text-gray-500">{invoice.token}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-lg text-gray-900">Blockchain Information</h3>
            </div>
            <div className="p-6">
              {invoice.blockchainInvoiceId ? (
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-500 mb-1">On-Chain Invoice ID</p>
                    <p className="font-mono text-sm text-gray-900 bg-gray-50 p-3 rounded-lg border border-gray-200">
                      {invoice.blockchainInvoiceId}
                    </p>
                  </div>
                  {invoice.blockchainTxHash && (
                    <div>
                      <p className="text-sm font-medium text-gray-500 mb-1">Creation Transaction</p>
                      <a 
                        href={`https://arbiscan.io/tx/${invoice.blockchainTxHash}`} 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 font-mono text-sm text-blue-600 hover:text-blue-800 bg-blue-50 hover:bg-blue-100 p-3 rounded-lg border border-blue-100 transition-colors w-full"
                      >
                        {invoice.blockchainTxHash}
                        <ExternalLink className="w-4 h-4 ml-auto" />
                      </a>
                    </div>
                  )}
                  <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-xl flex items-start gap-3">
                    <div className="mt-0.5"><AlertCircle className="w-5 h-5 text-blue-600" /></div>
                    <p className="text-sm text-blue-800">This invoice is secured on the Arbitrum network. Payments made to this invoice will automatically update its status via smart contract events.</p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-6 text-gray-500">
                  <p>Not yet synced to blockchain</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-6 border-b border-gray-100">
              <h3 className="font-semibold text-lg text-gray-900">Status Timeline</h3>
            </div>
            <div className="p-6">
              <div className="relative border-l-2 border-gray-100 ml-3 space-y-6">
                <div className="relative pl-6">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-white"></div>
                  <p className="font-medium text-gray-900 text-sm">Invoice Created</p>
                  <p className="text-xs text-gray-500 mt-1">{format(new Date(invoice.createdAt), 'MMM dd, yyyy HH:mm')}</p>
                </div>
                
                {invoice.blockchainInvoiceId && (
                  <div className="relative pl-6">
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-500 ring-4 ring-white"></div>
                    <p className="font-medium text-gray-900 text-sm">Synced to Arbitrum</p>
                    <p className="text-xs text-gray-500 mt-1">Confirmed on-chain</p>
                  </div>
                )}

                {invoice.status === 'PAID' && (
                  <div className="relative pl-6">
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-white"></div>
                    <p className="font-medium text-gray-900 text-sm">Payment Received</p>
                    <p className="text-xs text-gray-500 mt-1">Confirmed by smart contract</p>
                  </div>
                )}
                
                {invoice.status === 'PENDING' && (
                  <div className="relative pl-6">
                    <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-amber-400 ring-4 ring-white border-2 border-white shadow-sm"></div>
                    <p className="font-medium text-amber-600 text-sm">Awaiting Payment</p>
                    <p className="text-xs text-gray-500 mt-1">Due {format(new Date(invoice.dueDate), 'MMM dd')}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
