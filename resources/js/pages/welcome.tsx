import React from 'react';
import { Head, Link } from '@inertiajs/react';
import { Button } from '@/components/ui/button';

interface Props {
    auth?: {
        user?: {
            id: number;
            name: string;
            email: string;
        };
    };
    [key: string]: unknown;
}

export default function Welcome({ auth }: Props) {
    return (
        <>
            <Head title="NotaKilat - Invoice & Expense Management" />
            
            <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
                {/* Header */}
                <header className="bg-white shadow-sm">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <div className="flex justify-between items-center py-6">
                            <div className="flex items-center">
                                <div className="flex-shrink-0">
                                    <h1 className="text-2xl font-bold text-indigo-600">📋 NotaKilat</h1>
                                </div>
                            </div>
                            <div className="flex items-center space-x-4">
                                {auth?.user ? (
                                    <Link
                                        href="/dashboard"
                                        className="text-gray-700 hover:text-indigo-600 font-medium"
                                    >
                                        Dashboard
                                    </Link>
                                ) : (
                                    <>
                                        <Link
                                            href="/login"
                                            className="text-gray-700 hover:text-indigo-600 font-medium"
                                        >
                                            Masuk
                                        </Link>
                                        <Link href="/register">
                                            <Button>
                                                Daftar Gratis
                                            </Button>
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="text-center">
                        <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
                            📋 <span className="text-indigo-600">NotaKilat</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-600 mb-8 max-w-3xl mx-auto">
                            Platform super-simple untuk freelancer dan UMKM Indonesia dalam membuat invoice profesional, 
                            tracking pembayaran, dan mengelola pengeluaran bisnis.
                        </p>
                        
                        {!auth?.user && (
                            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                                <Link href="/register">
                                    <Button size="lg" className="w-full sm:w-auto">
                                        🚀 Mulai Gratis Sekarang
                                    </Button>
                                </Link>
                                <Link href="/login">
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto">
                                        👋 Sudah Punya Akun? Masuk
                                    </Button>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Features Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                        <div className="bg-white rounded-lg shadow-md p-6 text-center">
                            <div className="text-4xl mb-4">📄</div>
                            <h3 className="text-lg font-semibold mb-2">Invoice Profesional</h3>
                            <p className="text-gray-600 text-sm">
                                Buat invoice yang rapi dan profesional dengan logo bisnis Anda. 
                                Otomatis generate nomor invoice dan perhitungan total.
                            </p>
                        </div>
                        
                        <div className="bg-white rounded-lg shadow-md p-6 text-center">
                            <div className="text-4xl mb-4">💰</div>
                            <h3 className="text-lg font-semibold mb-2">Tracking Pembayaran</h3>
                            <p className="text-gray-600 text-sm">
                                Monitor status pembayaran invoice (Draft, Terkirim, Lunas, Overdue). 
                                Lihat total revenue dan outstanding dengan mudah.
                            </p>
                        </div>
                        
                        <div className="bg-white rounded-lg shadow-md p-6 text-center">
                            <div className="text-4xl mb-4">📊</div>
                            <h3 className="text-lg font-semibold mb-2">Manajemen Pengeluaran</h3>
                            <p className="text-gray-600 text-sm">
                                Catat dan kategorikan semua pengeluaran bisnis. 
                                Filter berdasarkan kategori dan tanggal untuk analisis yang lebih baik.
                            </p>
                        </div>
                        
                        <div className="bg-white rounded-lg shadow-md p-6 text-center">
                            <div className="text-4xl mb-4">👥</div>
                            <h3 className="text-lg font-semibold mb-2">Database Klien</h3>
                            <p className="text-gray-600 text-sm">
                                Simpan informasi klien (nama, email, alamat, telepon) 
                                untuk memudahkan pembuatan invoice selanjutnya.
                            </p>
                        </div>
                    </div>

                    {/* Dashboard Preview */}
                    <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
                        <h2 className="text-2xl font-bold text-center mb-8">🎯 Dashboard yang Mudah Dipahami</h2>
                        <div className="grid md:grid-cols-3 gap-6">
                            <div className="bg-green-50 border border-green-200 rounded-lg p-6">
                                <div className="flex items-center mb-2">
                                    <div className="text-2xl mr-2">💵</div>
                                    <h3 className="font-semibold text-green-800">Total Revenue</h3>
                                </div>
                                <p className="text-2xl font-bold text-green-600">Rp 15.500.000</p>
                                <p className="text-sm text-green-600">Invoice yang sudah lunas bulan ini</p>
                            </div>
                            
                            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-6">
                                <div className="flex items-center mb-2">
                                    <div className="text-2xl mr-2">⏳</div>
                                    <h3 className="font-semibold text-yellow-800">Outstanding</h3>
                                </div>
                                <p className="text-2xl font-bold text-yellow-600">Rp 8.200.000</p>
                                <p className="text-sm text-yellow-600">Invoice yang belum dibayar</p>
                            </div>
                            
                            <div className="bg-red-50 border border-red-200 rounded-lg p-6">
                                <div className="flex items-center mb-2">
                                    <div className="text-2xl mr-2">💸</div>
                                    <h3 className="font-semibold text-red-800">Total Expenses</h3>
                                </div>
                                <p className="text-2xl font-bold text-red-600">Rp 3.750.000</p>
                                <p className="text-sm text-red-600">Pengeluaran bulan ini</p>
                            </div>
                        </div>
                    </div>

                    {/* Pricing */}
                    <div className="bg-white rounded-lg shadow-lg p-8">
                        <h2 className="text-2xl font-bold text-center mb-8">💎 Paket Berlangganan</h2>
                        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                            <div className="border border-gray-200 rounded-lg p-6">
                                <div className="text-center">
                                    <h3 className="text-xl font-bold mb-2">🆓 Gratis</h3>
                                    <p className="text-3xl font-bold text-gray-900 mb-4">Rp 0<span className="text-sm font-normal">/bulan</span></p>
                                    <ul className="text-left space-y-2 mb-6">
                                        <li className="flex items-center">
                                            <span className="text-green-500 mr-2">✓</span>
                                            5 Invoice per bulan
                                        </li>
                                        <li className="flex items-center">
                                            <span className="text-green-500 mr-2">✓</span>
                                            20 Expense entries per bulan
                                        </li>
                                        <li className="flex items-center">
                                            <span className="text-green-500 mr-2">✓</span>
                                            Database klien unlimited
                                        </li>
                                        <li className="flex items-center">
                                            <span className="text-green-500 mr-2">✓</span>
                                            Export PDF invoice
                                        </li>
                                    </ul>
                                    {!auth?.user && (
                                        <Link href="/register">
                                            <Button variant="outline" className="w-full">
                                                Mulai Gratis
                                            </Button>
                                        </Link>
                                    )}
                                </div>
                            </div>
                            
                            <div className="border border-indigo-200 rounded-lg p-6 bg-indigo-50">
                                <div className="text-center">
                                    <h3 className="text-xl font-bold mb-2">⭐ Pro</h3>
                                    <p className="text-3xl font-bold text-indigo-600 mb-4">Rp 99.000<span className="text-sm font-normal">/bulan</span></p>
                                    <ul className="text-left space-y-2 mb-6">
                                        <li className="flex items-center">
                                            <span className="text-green-500 mr-2">✓</span>
                                            Invoice unlimited
                                        </li>
                                        <li className="flex items-center">
                                            <span className="text-green-500 mr-2">✓</span>
                                            Expense unlimited
                                        </li>
                                        <li className="flex items-center">
                                            <span className="text-green-500 mr-2">✓</span>
                                            Klien unlimited
                                        </li>
                                        <li className="flex items-center">
                                            <span className="text-green-500 mr-2">✓</span>
                                            Analytics & reports
                                        </li>
                                        <li className="flex items-center">
                                            <span className="text-green-500 mr-2">✓</span>
                                            Priority support
                                        </li>
                                    </ul>
                                    {!auth?.user ? (
                                        <Link href="/register">
                                            <Button className="w-full">
                                                Upgrade ke Pro
                                            </Button>
                                        </Link>
                                    ) : (
                                        <Button className="w-full">
                                            Upgrade ke Pro
                                        </Button>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </main>

                {/* Footer */}
                <footer className="bg-gray-800 text-white py-8">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                        <p className="text-lg mb-2">🇮🇩 Dibuat khusus untuk freelancer dan UMKM Indonesia</p>
                        <p className="text-gray-400">
                            © 2024 NotaKilat. Platform invoice dan expense management yang simple dan powerful.
                        </p>
                    </div>
                </footer>
            </div>
        </>
    );
}