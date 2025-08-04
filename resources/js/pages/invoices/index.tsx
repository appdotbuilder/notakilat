import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/components/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';

interface Invoice {
    id: number;
    invoice_number: string;
    client: {
        name: string;
    };
    total_amount: number;
    status: string;
    due_date: string;
    created_at: string;
}

interface Props {
    invoices: {
        data: Invoice[];
        links: Array<{ url: string | null; label: string; active: boolean; }>;
        meta: { current_page: number; last_page: number; per_page: number; total: number; };
    };
    filters: {
        status?: string;
    };
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Invoice', href: '/invoices' },
];

function formatCurrency(amount: number): string {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0,
    }).format(amount);
}

function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('id-ID');
}

function getStatusBadge(status: string): string {
    const statusMap: Record<string, string> = {
        draft: 'bg-gray-100 text-gray-800',
        sent: 'bg-blue-100 text-blue-800',
        paid: 'bg-green-100 text-green-800',
        overdue: 'bg-red-100 text-red-800'
    };
    return statusMap[status] || 'bg-gray-100 text-gray-800';
}

function getStatusText(status: string): string {
    const statusMap: Record<string, string> = {
        draft: 'Draft',
        sent: 'Terkirim',
        paid: 'Lunas',
        overdue: 'Overdue'
    };
    return statusMap[status] || status;
}

export default function InvoiceIndex({ invoices, filters }: Props) {
    const handleStatusFilter = (status: string | null) => {
        router.get('/invoices', { status }, { preserveState: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Invoice" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">📄 Invoice</h1>
                        <p className="text-gray-600">Kelola semua invoice Anda</p>
                    </div>
                    <Link href="/invoices/create">
                        <Button>
                            Buat Invoice Baru
                        </Button>
                    </Link>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-lg border p-4">
                    <div className="flex flex-wrap gap-2">
                        <Button
                            variant={!filters.status ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleStatusFilter(null)}
                        >
                            Semua
                        </Button>
                        <Button
                            variant={filters.status === 'draft' ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleStatusFilter('draft')}
                        >
                            Draft
                        </Button>
                        <Button
                            variant={filters.status === 'sent' ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleStatusFilter('sent')}
                        >
                            Terkirim
                        </Button>
                        <Button
                            variant={filters.status === 'paid' ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleStatusFilter('paid')}
                        >
                            Lunas
                        </Button>
                        <Button
                            variant={filters.status === 'overdue' ? "default" : "outline"}
                            size="sm"
                            onClick={() => handleStatusFilter('overdue')}
                        >
                            Overdue
                        </Button>
                    </div>
                </div>

                {/* Invoice List */}
                <div className="bg-white rounded-lg border">
                    {invoices.data.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Invoice
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Klien
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Total
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Status
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Jatuh Tempo
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {invoices.data.map((invoice) => (
                                        <tr key={invoice.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {invoice.invoice_number}
                                                    </div>
                                                    <div className="text-sm text-gray-500">
                                                        {formatDate(invoice.created_at)}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">
                                                    {invoice.client.name}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-gray-900">
                                                    {formatCurrency(invoice.total_amount)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(invoice.status)}`}>
                                                    {getStatusText(invoice.status)}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {formatDate(invoice.due_date)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <Link
                                                    href={`/invoices/${invoice.id}`}
                                                    className="text-indigo-600 hover:text-indigo-900 mr-3"
                                                >
                                                    Lihat
                                                </Link>
                                                <Link
                                                    href={`/invoices/${invoice.id}/edit`}
                                                    className="text-gray-600 hover:text-gray-900"
                                                >
                                                    Edit
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="text-center py-12">
                            <div className="text-6xl mb-4">📄</div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">
                                Belum ada invoice
                            </h3>
                            <p className="text-gray-500 mb-4">
                                Mulai dengan membuat invoice pertama Anda
                            </p>
                            <Link href="/invoices/create">
                                <Button>
                                    Buat Invoice Baru
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {invoices.data.length > 0 && invoices.links && (
                    <div className="flex justify-center">
                        <nav className="flex space-x-1">
                            {invoices.links.map((link, index: number) => (
                                <button
                                    key={index}
                                    onClick={() => link.url && router.get(link.url)}
                                    disabled={!link.url}
                                    className={`px-3 py-2 text-sm rounded-md ${
                                        link.active
                                            ? 'bg-indigo-600 text-white'
                                            : link.url
                                            ? 'bg-white text-gray-700 hover:bg-gray-50 border'
                                            : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </nav>
                    </div>
                )}
            </div>
        </AppLayout>
    );
}