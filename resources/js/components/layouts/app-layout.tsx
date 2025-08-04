import React from 'react';
import { Link, usePage } from '@inertiajs/react';
import { BreadcrumbItem } from '@/types';

interface AppLayoutProps {
    children: React.ReactNode;
    breadcrumbs?: BreadcrumbItem[];
}

export default function AppLayout({ children, breadcrumbs }: AppLayoutProps) {
    const { auth } = usePage().props as { auth?: { user?: { name: string; } }; [key: string]: unknown; };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navigation */}
            <nav className="bg-white shadow-sm border-b">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center">
                            <Link href="/dashboard" className="flex items-center">
                                <h1 className="text-xl font-bold text-indigo-600">📋 NotaKilat</h1>
                            </Link>
                            <div className="hidden md:ml-6 md:flex md:space-x-8">
                                <Link
                                    href="/dashboard"
                                    className="text-gray-900 hover:text-indigo-600 px-3 py-2 text-sm font-medium"
                                >
                                    Dashboard
                                </Link>
                                <Link
                                    href="/invoices"
                                    className="text-gray-500 hover:text-indigo-600 px-3 py-2 text-sm font-medium"
                                >
                                    Invoice
                                </Link>
                                <Link
                                    href="/expenses"
                                    className="text-gray-500 hover:text-indigo-600 px-3 py-2 text-sm font-medium"
                                >
                                    Pengeluaran
                                </Link>
                                <Link
                                    href="/clients"
                                    className="text-gray-500 hover:text-indigo-600 px-3 py-2 text-sm font-medium"
                                >
                                    Klien
                                </Link>
                            </div>
                        </div>
                        
                        <div className="flex items-center space-x-4">
                            <div className="text-sm text-gray-700">
                                {auth?.user?.name}
                            </div>
                            <Link
                                href="/profile"
                                className="text-gray-500 hover:text-indigo-600 px-3 py-2 text-sm font-medium"
                            >
                                Profil
                            </Link>
                            <Link
                                href="/logout"
                                method="post"
                                as="button"
                                className="text-gray-500 hover:text-red-600 px-3 py-2 text-sm font-medium"
                            >
                                Keluar
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Breadcrumbs */}
            {breadcrumbs && breadcrumbs.length > 0 && (
                <div className="bg-white border-b">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
                        <nav className="flex" aria-label="Breadcrumb">
                            <ol className="flex items-center space-x-4">
                                {breadcrumbs.map((breadcrumb, index) => (
                                    <li key={index}>
                                        <div className="flex items-center">
                                            {index > 0 && (
                                                <svg
                                                    className="flex-shrink-0 h-5 w-5 text-gray-400 mr-4"
                                                    xmlns="http://www.w3.org/2000/svg"
                                                    fill="currentColor"
                                                    viewBox="0 0 20 20"
                                                    aria-hidden="true"
                                                >
                                                    <path d="M5.555 17.776l8-16 .894.448-8 16-.894-.448z" />
                                                </svg>
                                            )}
                                            <Link
                                                href={breadcrumb.href}
                                                className={`text-sm font-medium ${
                                                    index === breadcrumbs.length - 1
                                                        ? 'text-gray-500'
                                                        : 'text-indigo-600 hover:text-indigo-500'
                                                }`}
                                            >
                                                {breadcrumb.title}
                                            </Link>
                                        </div>
                                    </li>
                                ))}
                            </ol>
                        </nav>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {children}
            </main>
        </div>
    );
}