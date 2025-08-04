import React from 'react';
import { Head, Link } from '@inertiajs/react';
import AppLayout from '@/components/layouts/app-layout';
import { Button } from '@/components/ui/button';
import { type BreadcrumbItem } from '@/types';

interface Props {
    metrics: {
        total_revenue: number;
        total_outstanding: number;
        total_expenses: number;
    };
    recent_invoices: Array<{
        id: number;
        invoice_number: string;
        client: {
            name: string;
        };
        total_amount: number;
        status: string;
        due_date: string;
    }>;
    recent_expenses: Array<{
        id: number;
        category: string;
        amount: number;
        description: string;
        expense_date: string;
    }>;
    subscription: {
        plan: string;
        monthly_invoice_count: number;
        monthly_expense_count: number;
        can_create_invoice: boolean;
        can_create_expense: boolean;
    } | null;
    [key: string]: unknown;
}

const breadcrumbs: BreadcrumbItem[] = [
    {
        title: 'Dashboard',
        href: '/dashboard',
    },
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

export default function Dashboard({ 
    metrics, 
    recent_invoices, 
    recent_expenses, 
    subscription 
}: Props) {
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Dashboard" />
            
            <div className="space-y-6">
                {/* Welcome Section */}
                <div className="bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg p-6 text-white">
                    <h1 className="text-2xl font-bold mb-2">👋 Selamat datang di NotaKilat!</h1>
                    <p className="text-indigo-100">
                        Kelola invoice dan expense bisnis Anda dengan mudah dan profesional.
                    </p>
                </div>

                {/* Quick Actions */}
                <div className="grid md:grid-cols-2 gap-4">
                    <Link href="/invoices/create">
                        <Button 
                            className="w-full h-16 text-lg" 
                            disabled={subscription ? !subscription.can_create_invoice : false}
                        >
                            📄 Buat Invoice Baru
                            {subscription && !subscription.can_create_invoice && (
                                <span className="block text-xs mt-1">
                                    Limit tercapai ({subscription.monthly_invoice_count}/5)
                                </span>
                            )}
                        </Button>
                    </Link>
                    <Link href="/expenses/create">
                        <Button 
                            variant="outline" 
                            className="w-full h-16 text-lg"
                            disabled={subscription ? !subscription.can_create_expense : false}
                        >
                            💸 Tambah Pengeluaran
                            {subscription && !subscription.can_create_expense && (
                                <span className="block text-xs mt-1">
                                    Limit tercapai ({subscription.monthly_expense_count}/20)
                                </span>
                            )}
                        </Button>
                    </Link>
                </div>

                {/* Metrics */}
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                        <div className="flex items-center mb-2">
                            <div className="text-2xl mr-2">💵</div>
                            <h3 className="font-semibold text-green-800">Total Revenue</h3>
                        </div>
                        <p className="text-2xl font-bold text-green-600">
                            {formatCurrency(metrics.total_revenue)}
                        </p>
                        <p className="text-sm text-green-600">Invoice yang sudah lunas bulan ini</p>
                    </div>
                    
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                        <div className="flex items-center mb-2">
                            <div className="text-2xl mr-2">⏳</div>
                            <h3 className="font-semibold text-yellow-800">Outstanding</h3>
                        </div>
                        <p className="text-2xl font-bold text-yellow-600">
                            {formatCurrency(metrics.total_outstanding)}
                        </p>
                        <p className="text-sm text-yellow-600">Invoice yang belum dibayar</p>
                    </div>
                    
                    <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                        <div className="flex items-center mb-2">
                            <div className="text-2xl mr-2">💸</div>
                            <h3 className="font-semibold text-red-800">Total Expenses</h3>
                        </div>
                        <p className="text-2xl font-bold text-red-600">
                            {formatCurrency(metrics.total_expenses)}
                        </p>
                        <p className="text-sm text-red-600">Pengeluaran bulan ini</p>
                    </div>
                </div>

                {/* Subscription Info */}
                {subscription && (
                    <div className={`border rounded-lg p-4 ${
                        subscription.plan === 'pro' 
                            ? 'bg-indigo-50 border-indigo-200' 
                            : 'bg-gray-50 border-gray-200'
                    }`}>
                        <div className="flex items-center justify-between">
                            <div>
                                <h3 className="font-semibold">
                                    {subscription.plan === 'pro' ? '⭐ Paket Pro' : '🆓 Paket Gratis'}
                                </h3>
                                <p className="text-sm text-gray-600">
                                    Invoice: {subscription.monthly_invoice_count}/
                                    {subscription.plan === 'pro' ? '∞' : '5'} • 
                                    Expense: {subscription.monthly_expense_count}/
                                    {subscription.plan === 'pro' ? '∞' : '20'}
                                </p>
                            </div>
                            {subscription.plan === 'free' && (
                                <Button size="sm">
                                    Upgrade ke Pro
                                </Button>
                            )}
                        </div>
                    </div>
                )}

                {/* Recent Activity */}
                <div className="grid md:grid-cols-2 gap-6">
                    {/* Recent Invoices */}
                    <div className="bg-white border rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">📄 Invoice Terbaru</h2>
                            <Link href="/invoices" className="text-indigo-600 hover:text-indigo-800 text-sm">
                                Lihat Semua
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {recent_invoices.length > 0 ? (
                                recent_invoices.map((invoice) => (
                                    <div key={invoice.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                        <div>
                                            <p className="font-medium">{invoice.invoice_number}</p>
                                            <p className="text-sm text-gray-600">{invoice.client.name}</p>
                                            <p className="text-xs text-gray-500">
                                                Jatuh tempo: {formatDate(invoice.due_date)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold">{formatCurrency(invoice.total_amount)}</p>
                                            <span className={`inline-flex px-2 py-1 text-xs rounded-full ${getStatusBadge(invoice.status)}`}>
                                                {getStatusText(invoice.status)}
                                            </span>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-500 text-center py-4">Belum ada invoice</p>
                            )}
                        </div>
                    </div>

                    {/* Recent Expenses */}
                    <div className="bg-white border rounded-lg p-6">
                        <div className="flex items-center justify-between mb-4">
                            <h2 className="text-lg font-semibold">💸 Pengeluaran Terbaru</h2>
                            <Link href="/expenses" className="text-indigo-600 hover:text-indigo-800 text-sm">
                                Lihat Semua
                            </Link>
                        </div>
                        <div className="space-y-3">
                            {recent_expenses.length > 0 ? (
                                recent_expenses.map((expense) => (
                                    <div key={expense.id} className="flex items-center justify-between p-3 bg-gray-50 rounded">
                                        <div>
                                            <p className="font-medium">{expense.description}</p>
                                            <p className="text-sm text-gray-600">{expense.category}</p>
                                            <p className="text-xs text-gray-500">
                                                {formatDate(expense.expense_date)}
                                            </p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold text-red-600">
                                                -{formatCurrency(expense.amount)}
                                            </p>
                                        </div>
                                    </div>
                                ))
                            ) : (
                                <p className="text-gray-500 text-center py-4">Belum ada pengeluaran</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </AppLayout>
    );
}