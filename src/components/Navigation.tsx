import Link from 'next/link';

export function Navigation() {
  return (
    <nav className="w-64 bg-gray-900 text-white h-full flex flex-col shadow-xl">
      <div className="p-6 flex items-center border-b border-gray-800">
        <Link href="/" className="font-bold text-2xl tracking-tight text-blue-400">
          CryptoPay
        </Link>
      </div>
      <div className="flex-1 px-4 space-y-2 mt-6">
        <Link href="/" className="block px-4 py-3 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">
          Dashboard
        </Link>
        <Link href="/invoices" className="block px-4 py-3 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">
          Invoices
        </Link>
        <Link href="/payments" className="block px-4 py-3 rounded-md text-sm font-medium text-gray-300 hover:bg-gray-800 hover:text-white transition-colors">
          Payments
        </Link>
      </div>
    </nav>
  );
}
