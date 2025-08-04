import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/components/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';

interface Client {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    address: string | null;
    invoices_count: number;
    created_at: string;
}

interface Props {
    clients: {
        data: Client[];
        links: Array<{ url: string | null; label: string; active: boolean; }>;
        meta: { current_page: number; last_page: number; per_page: number; total: number; };
    };
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Klien', href: '/clients' },
];

function formatDate(dateString: string): string {
    return new Date(dateString).toLocaleDateString('id-ID');
}

export default function ClientIndex({ clients }: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Klien" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">👥 Klien</h1>
                        <p className="text-gray-600">Kelola database klien Anda</p>
                    </div>
                    <Link href="/clients/create">
                        <Button>
                            Tambah Klien Baru
                        </Button>
                    </Link>
                </div>

                {/* Client List */}
                <div className="bg-white rounded-lg border">
                    {clients.data.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Nama
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Kontak
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Invoice
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Bergabung
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {clients.data.map((client) => (
                                        <tr key={client.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {client.name}
                                                    </div>
                                                    {client.address && (
                                                        <div className="text-sm text-gray-500 truncate max-w-xs">
                                                            {client.address}
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div>
                                                    {client.email && (
                                                        <div className="text-sm text-gray-900">
                                                            {client.email}
                                                        </div>
                                                    )}
                                                    {client.phone && (
                                                        <div className="text-sm text-gray-500">
                                                            {client.phone}
                                                        </div>
                                                    )}
                                                    {!client.email && !client.phone && (
                                                        <div className="text-sm text-gray-400">
                                                            Tidak ada kontak
                                                        </div>
                                                    )}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm text-gray-900">
                                                    {client.invoices_count} invoice
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {formatDate(client.created_at)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <Link
                                                    href={`/clients/${client.id}`}
                                                    className="text-indigo-600 hover:text-indigo-900 mr-3"
                                                >
                                                    Lihat
                                                </Link>
                                                <Link
                                                    href={`/clients/${client.id}/edit`}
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
                            <div className="text-6xl mb-4">👥</div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">
                                Belum ada klien
                            </h3>
                            <p className="text-gray-500 mb-4">
                                Mulai dengan menambahkan klien pertama Anda
                            </p>
                            <Link href="/clients/create">
                                <Button>
                                    Tambah Klien Baru
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {clients.data.length > 0 && clients.links && (
                    <div className="flex justify-center">
                        <nav className="flex space-x-1">
                            {clients.links.map((link, index: number) => (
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