<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Models\Invoice;
use App\Models\Expense;
use Illuminate\Http\Request;
use Inertia\Inertia;

class DashboardController extends Controller
{
    /**
     * Display the dashboard.
     */
    public function index(Request $request)
    {
        $user = $request->user();
        
        // Get current month metrics
        $totalRevenue = $user->invoices()
            ->where('status', 'paid')
            ->whereMonth('created_at', now()->month)
            ->whereYear('created_at', now()->year)
            ->sum('total_amount');
            
        $totalOutstanding = $user->invoices()
            ->whereIn('status', ['sent', 'overdue'])
            ->sum('total_amount');
            
        $totalExpenses = $user->expenses()
            ->whereMonth('expense_date', now()->month)
            ->whereYear('expense_date', now()->year)
            ->sum('amount');

        // Get recent invoices
        $recentInvoices = $user->invoices()
            ->with('client')
            ->latest()
            ->take(5)
            ->get();

        // Get recent expenses
        $recentExpenses = $user->expenses()
            ->latest()
            ->take(5)
            ->get();

        // Get subscription info
        $subscription = $user->subscription;
        
        return Inertia::render('dashboard', [
            'metrics' => [
                'total_revenue' => $totalRevenue,
                'total_outstanding' => $totalOutstanding,
                'total_expenses' => $totalExpenses,
            ],
            'recent_invoices' => $recentInvoices,
            'recent_expenses' => $recentExpenses,
            'subscription' => $subscription,
        ]);
    }
}