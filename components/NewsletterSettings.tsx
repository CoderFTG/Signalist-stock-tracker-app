'use client';

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { updateNewsletterPreference } from "@/lib/actions/user.actions";

interface NewsletterSettingsProps {
    email: string;
    initialSubscribed: boolean;
}

const NewsletterSettings = ({ email, initialSubscribed }: NewsletterSettingsProps) => {
    const [subscribed, setSubscribed] = useState(initialSubscribed);
    const [isPending, startTransition] = useTransition();

    const handleToggle = () => {
        const next = !subscribed;
        // Optimistically update, roll back on failure.
        setSubscribed(next);

        startTransition(async () => {
            const result = await updateNewsletterPreference({ email, subscribed: next });

            if (result.success) {
                toast.success(
                    next
                        ? "You're subscribed to the daily newsletter."
                        : "You've unsubscribed from the daily newsletter."
                );
            } else {
                setSubscribed(!next);
                toast.error('Could not update your preference', {
                    description: result.error || 'Please try again later.',
                });
            }
        });
    };

    return (
        <div className="flex items-center justify-between gap-6 rounded-lg border border-gray-700 bg-gray-800/40 p-5">
            <div className="flex flex-col gap-1">
                <span className="text-base font-medium text-gray-100">Daily market newsletter</span>
                <span className="text-sm text-gray-500">
                    A daily news summary tailored to your watchlist, delivered to {email}.
                </span>
            </div>

            <button
                type="button"
                role="switch"
                aria-checked={subscribed}
                aria-label="Toggle daily newsletter subscription"
                disabled={isPending}
                onClick={handleToggle}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition-colors disabled:cursor-not-allowed disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-yellow-500 ${
                    subscribed ? 'bg-yellow-500' : 'bg-gray-600'
                }`}
            >
                <span
                    className={`inline-block h-5 w-5 transform rounded-full bg-white transition-transform ${
                        subscribed ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                />
            </button>
        </div>
    );
};

export default NewsletterSettings;
