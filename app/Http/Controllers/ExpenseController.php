<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use App\Http\Requests\StoreExpenseRequest;
use App\Http\Requests\UpdateExpenseRequest;
use App\Models\Expense;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ExpenseController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $expenses = $request->user()
            ->expenses()
            ->when($request->category, function ($query, $category) {
                $query->where('category', $category);
            })
            ->when($request->month, function ($query, $month) {
                $query->whereMonth('expense_date', $month);
            })
            ->latest('expense_date')
            ->paginate(10);

        $categories = $request->user()
            ->expenses()
            ->distinct()
            ->pluck('category');
        
        return Inertia::render('expenses/index', [
            'expenses' => $expenses,
            'categories' => $categories,
            'filters' => $request->only(['category', 'month'])
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $categories = [
            'Marketing',
            'Supplies',
            'Rent',
            'Transport',
            'Utilities',
            'Food & Beverages',
            'Professional Services',
            'Equipment',
            'Software',
            'Other'
        ];
        
        return Inertia::render('expenses/create', [
            'categories' => $categories
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreExpenseRequest $request)
    {
        $user = $request->user();
        
        // Check subscription limits
        $subscription = $user->subscription;
        if ($subscription && !$subscription->can_create_expense) {
            return redirect()->back()
                ->withErrors(['limit' => 'Anda telah mencapai batas maksimal expense untuk bulan ini.']);
        }

        $expense = $user->expenses()->create($request->validated());

        // Update subscription count
        if ($user->subscription) {
            $user->subscription->increment('monthly_expense_count');
        }

        return redirect()->route('expenses.show', $expense)
            ->with('success', 'Pengeluaran berhasil ditambahkan.');
    }

    /**
     * Display the specified resource.
     */
    public function show(Request $request, Expense $expense)
    {
        // Ensure user owns this expense
        if ($expense->user_id !== $request->user()->id) {
            abort(404);
        }
        
        return Inertia::render('expenses/show', [
            'expense' => $expense
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Request $request, Expense $expense)
    {
        // Ensure user owns this expense
        if ($expense->user_id !== $request->user()->id) {
            abort(404);
        }

        $categories = [
            'Marketing',
            'Supplies',
            'Rent',
            'Transport',
            'Utilities',
            'Food & Beverages',
            'Professional Services',
            'Equipment',
            'Software',
            'Other'
        ];
        
        return Inertia::render('expenses/edit', [
            'expense' => $expense,
            'categories' => $categories
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(UpdateExpenseRequest $request, Expense $expense)
    {
        // Ensure user owns this expense
        if ($expense->user_id !== $request->user()->id) {
            abort(404);
        }

        $expense->update($request->validated());

        return redirect()->route('expenses.show', $expense)
            ->with('success', 'Pengeluaran berhasil diperbarui.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Request $request, Expense $expense)
    {
        // Ensure user owns this expense
        if ($expense->user_id !== $request->user()->id) {
            abort(404);
        }

        $expense->delete();

        return redirect()->route('expenses.index')
            ->with('success', 'Pengeluaran berhasil dihapus.');
    }
}