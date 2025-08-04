<?php

namespace App\Services;

use App\Models\User;
use App\Models\Subscription;
use Carbon\Carbon;

class SubscriptionService
{
    /**
     * Reset monthly counters for all active subscriptions.
     *
     * @return int Number of subscriptions reset
     */
    public function resetMonthlyCounters(): int
    {
        return Subscription::where('is_active', true)
            ->update([
                'monthly_invoice_count' => 0,
                'monthly_expense_count' => 0,
            ]);
    }

    /**
     * Check if user can create an invoice based on their subscription.
     *
     * @param User $user
     * @return bool
     */
    public function canCreateInvoice(User $user): bool
    {
        $subscription = $user->subscription;
        
        if (!$subscription || !$subscription->is_active) {
            return false;
        }

        return $subscription->can_create_invoice;
    }

    /**
     * Check if user can create an expense based on their subscription.
     *
     * @param User $user
     * @return bool
     */
    public function canCreateExpense(User $user): bool
    {
        $subscription = $user->subscription;
        
        if (!$subscription || !$subscription->is_active) {
            return false;
        }

        return $subscription->can_create_expense;
    }

    /**
     * Increment invoice count for user's subscription.
     *
     * @param User $user
     * @return void
     */
    public function incrementInvoiceCount(User $user): void
    {
        if ($user->subscription) {
            $user->subscription->increment('monthly_invoice_count');
        }
    }

    /**
     * Increment expense count for user's subscription.
     *
     * @param User $user
     * @return void
     */
    public function incrementExpenseCount(User $user): void
    {
        if ($user->subscription) {
            $user->subscription->increment('monthly_expense_count');
        }
    }

    /**
     * Upgrade user to pro plan.
     *
     * @param User $user
     * @return Subscription
     */
    public function upgradeToPro(User $user): Subscription
    {
        $subscription = $user->subscription ?? new Subscription(['user_id' => $user->id]);
        
        $subscription->fill([
            'plan' => 'pro',
            'starts_at' => Carbon::now(),
            'ends_at' => Carbon::now()->addMonth(),
            'is_active' => true,
        ]);
        
        $subscription->save();
        
        return $subscription;
    }

    /**
     * Get subscription limits for a plan.
     *
     * @param string $plan
     * @return array
     */
    public function getPlanLimits(string $plan): array
    {
        $limits = [
            'free' => [
                'invoices' => 5,
                'expenses' => 20,
                'clients' => null, // unlimited
                'features' => [
                    'pdf_export' => true,
                    'analytics' => false,
                    'priority_support' => false,
                ]
            ],
            'pro' => [
                'invoices' => null, // unlimited
                'expenses' => null, // unlimited
                'clients' => null, // unlimited
                'features' => [
                    'pdf_export' => true,
                    'analytics' => true,
                    'priority_support' => true,
                ]
            ]
        ];

        return $limits[$plan] ?? $limits['free'];
    }
}