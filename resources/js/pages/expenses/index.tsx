import React from 'react';
import { Head, Link, router } from '@inertiajs/react';
import AppLayout from '@/components/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';

interface Expense {
    id: number;
    category: string;
    amount: number;
    description: string;
    expense_date: string;
    created_at: string;
}

interface Props {
    expenses: {
        data: Expense[];
        links: Array<{ url: string | null; label: string; active: boolean; }>;
        meta: { current_page: number; last_page: number; per_page: number; total: number; };
    };
    categories: string[];
    filters: {
        category?: string;
        month?: string;
    };
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Dashboard', href: '/dashboard' },
    { title: 'Pengeluaran', href: '/expenses' },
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

function getCategoryColor(category: string): string {
    const colors: Record<string, string> = {
        'Marketing': 'bg-purple-100 text-purple-800',
        'Supplies': 'bg-blue-100 text-blue-800',
        'Rent': 'bg-green-100 text-green-800',
        'Transport': 'bg-yellow-100 text-yellow-800',
        'Utilities': 'bg-red-100 text-red-800',
        'Food & Beverages': 'bg-pink-100 text-pink-800',
        'Professional Services': 'bg-indigo-100 text-indigo-800',
        'Equipment': 'bg-gray-100 text-gray-800',
        'Software': 'bg-cyan-100 text-cyan-800',
        'Other': 'bg-slate-100 text-slate-800',
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
}

export default function ExpenseIndex({ expenses, categories, filters }: Props) {
    const handleCategoryFilter = (category: string | null) => {
        router.get('/expenses', { category, month: filters.month }, { preserveState: true });
    };

    const handleMonthFilter = (month: string | null) => {
        router.get('/expenses', { category: filters.category, month }, { preserveState: true });
    };


    const months = [
        { value: '1', label: 'Januari' },
        { value: '2', label: 'Februari' },
        { value: '3', label: 'Maret' },
        { value: '4', label: 'April' },
        { value: '5', label: 'Mei' },
        { value: '6', label: 'Juni' },
        { value: '7', label: 'Juli' },
        { value: '8', label: 'Agustus' },
        { value: '9', label: 'September' },
        { value: '10', label: 'Oktober' },
        { value: '11', label: 'November' },
        { value: '12', label: 'Desember' },
    ];

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Pengeluaran" />
            
            <div className="space-y-6">
                {/* Header */}
                <div className="flex justify-between items-center">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">💸 Pengeluaran</h1>
                        <p className="text-gray-600">Kelola dan track pengeluaran bisnis Anda</p>
                    </div>
                    <Link href="/expenses/create">
                        <Button>
                            Tambah Pengeluaran
                        </Button>
                    </Link>
                </div>

                {/* Filters */}
                <div className="bg-white rounded-lg border p-4 space-y-4">
                    {/* Category Filter */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Filter berdasarkan kategori:
                        </label>
                        <div className="flex flex-wrap gap-2">
                            <Button
                                variant={!filters.category ? "default" : "outline"}
                                size="sm"
                                onClick={() => handleCategoryFilter(null)}
                            >
                                Semua Kategori
                            </Button>
                            {categories.map((category) => (
                                <Button
                                    key={category}
                                    variant={filters.category === category ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => handleCategoryFilter(category)}
                                >
                                    {category}
                                </Button>
                            ))}
                        </div>
                    </div>

                    {/* Month Filter */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            Filter berdasarkan bulan:
                        </label>
                        <div className="flex flex-wrap gap-2">
                            <Button
                                variant={!filters.month ? "default" : "outline"}
                                size="sm"
                                onClick={() => handleMonthFilter(null)}
                            >
                                Semua Bulan
                            </Button>
                            {months.map((month) => (
                                <Button
                                    key={month.value}
                                    variant={filters.month === month.value ? "default" : "outline"}
                                    size="sm"
                                    onClick={() => handleMonthFilter(month.value)}
                                >
                                    {month.label}
                                </Button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Expense List */}
                <div className="bg-white rounded-lg border">
                    {expenses.data.length > 0 ? (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Tanggal
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Kategori
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Deskripsi
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Jumlah
                                        </th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                            Aksi
                                        </th>
                                    </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                    {expenses.data.map((expense) => (
                                        <tr key={expense.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                                {formatDate(expense.expense_date)}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getCategoryColor(expense.category)}`}>
                                                    {expense.category}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="text-sm text-gray-900 max-w-xs truncate">
                                                    {expense.description}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <div className="text-sm font-medium text-red-600">
                                                    -{formatCurrency(expense.amount)}
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <Link
                                                    href={`/expenses/${expense.id}`}
                                                    className="text-indigo-600 hover:text-indigo-900 mr-3"
                                                >
                                                    Lihat
                                                </Link>
                                                <Link
                                                    href={`/expenses/${expense.id}/edit`}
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
                            <div className="text-6xl mb-4">💸</div>
                            <h3 className="text-lg font-medium text-gray-900 mb-2">
                                Belum ada pengeluaran
                            </h3>
                            <p className="text-gray-500 mb-4">
                                Mulai dengan mencatat pengeluaran pertama Anda
                            </p>
                            <Link href="/expenses/create">
                                <Button>
                                    Tambah Pengeluaran
                                </Button>
                            </Link>
                        </div>
                    )}
                </div>

                {/* Pagination */}
                {expenses.data.length > 0 && expenses.links && (
                    <div className="flex justify-center">
                        <nav className="flex space-x-1">
                            {expenses.links.map((link, index: number) => (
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