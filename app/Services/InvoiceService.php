<?php

namespace App\Services;

use App\Models\Invoice;
use Carbon\Carbon;

class InvoiceService
{
    /**
     * Update invoices that are past due to overdue status.
     *
     * @return int Number of invoices updated
     */
    public function updateOverdueInvoices(): int
    {
        return Invoice::where('status', 'sent')
            ->where('due_date', '<', Carbon::today())
            ->update(['status' => 'overdue']);
    }

    /**
     * Calculate invoice totals based on items, discount, and tax.
     *
     * @param array $items
     * @param float $discountPercentage
     * @param float $taxPercentage
     * @return array
     */
    public function calculateInvoiceTotals(array $items, float $discountPercentage = 0, float $taxPercentage = 0): array
    {
        $subtotal = 0;
        
        foreach ($items as $item) {
            $subtotal += $item['quantity'] * $item['price'];
        }
        
        $discountAmount = $subtotal * ($discountPercentage / 100);
        $taxableAmount = $subtotal - $discountAmount;
        $taxAmount = $taxableAmount * ($taxPercentage / 100);
        $totalAmount = $taxableAmount + $taxAmount;

        return [
            'subtotal' => $subtotal,
            'discount_percentage' => $discountPercentage,
            'discount_amount' => $discountAmount,
            'tax_percentage' => $taxPercentage,
            'tax_amount' => $taxAmount,
            'total_amount' => $totalAmount,
        ];
    }

    /**
     * Get invoice statistics for a user.
     *
     * @param int $userId
     * @return array
     */
    public function getInvoiceStats(int $userId): array
    {
        $invoices = Invoice::where('user_id', $userId);

        return [
            'total_invoices' => $invoices->count(),
            'draft_count' => $invoices->where('status', 'draft')->count(),
            'sent_count' => $invoices->where('status', 'sent')->count(),
            'paid_count' => $invoices->where('status', 'paid')->count(),
            'overdue_count' => $invoices->where('status', 'overdue')->count(),
            'total_revenue' => $invoices->where('status', 'paid')->sum('total_amount'),
            'outstanding_amount' => $invoices->whereIn('status', ['sent', 'overdue'])->sum('total_amount'),
        ];
    }
}