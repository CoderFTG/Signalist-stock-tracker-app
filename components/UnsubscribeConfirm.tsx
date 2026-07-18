'use client';

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { unsubscribeFromNewsletter, resubscribeToNewsletter } from "@/lib/actions/user.actions";

interface UnsubscribeConfirmProps {
    email: string;
    token: string;
}

const UnsubscribeConfirm = ({ email, token }: UnsubscribeConfirmProps) => {
    const [status, setStatus] = useState<'idle' | 'loading' | 'done' | 'error' | 'resubscribing' | 'resubscribed'>('idle');
    const [errorMessage, setErrorMessage] = useState<string>('');

    const handleUnsubscribe = async () => {
        setStatus('loading');
        try {
            const result = await unsubscribeFromNewsletter({ email, token });
            if (result.success) {
                setStatus('done');
            } else {
                setErrorMessage(result.error || 'Something went wrong.');
                setStatus('error');
            }
        } catch {
            setErrorMessage('Something went wrong. Please try again.');
            setStatus('error');
        }
    };

    const handleResubscribe = async () => {
        setStatus('resubscribing');
        try {
            const result = await resubscribeToNewsletter({ email, token });
            if (result.success) {
                setStatus('resubscribed');
            } else {
                setErrorMessage(result.error || 'Something went wrong.');
                setStatus('error');
            }
        } catch {
            setErrorMessage('Something went wrong. Please try again.');
            setStatus('error');
        }
    };

    if (status === 'resubscribed') {
        return (
            <div className="flex flex-col gap-4 text-center">
                <h1 className="text-2xl font-semibold text-gray-100">You&apos;re subscribed again</h1>
                <p className="text-sm text-gray-400">
                    {email} will keep receiving the daily market newsletter.
                </p>
                <Link href="/dashboard" className="text-yellow-500 underline">
                    Go to Signalist
                </Link>
            </div>
        );
    }

    if (status === 'done') {
        return (
            <div className="flex flex-col gap-4 text-center">
                <h1 className="text-2xl font-semibold text-gray-100">You&apos;re unsubscribed</h1>
                <p className="text-sm text-gray-400">
                    {email} will no longer receive the daily market newsletter. Changed your mind?
                </p>
                <div className="mt-2 flex justify-center gap-3">
                    <Button
                        type="button"
                        className="yellow-btn"
                        disabled={status !== 'done'}
                        onClick={handleResubscribe}
                    >
                        Re-subscribe
                    </Button>
                    <Button asChild variant="secondary">
                        <Link href="/dashboard">Go to Signalist</Link>
                    </Button>
                </div>
            </div>
        );
    }

    if (status === 'resubscribing') {
        return (
            <div className="flex flex-col gap-4 text-center">
                <h1 className="text-2xl font-semibold text-gray-100">Re-subscribing...</h1>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4 text-center">
            <h1 className="text-2xl font-semibold text-gray-100">Unsubscribe from the newsletter?</h1>
            <p className="text-sm text-gray-400">
                Confirm that you want to stop receiving the daily market newsletter at {email}.
            </p>

            {status === 'error' && (
                <p className="text-sm text-red-400">{errorMessage}</p>
            )}

            <div className="mt-2 flex justify-center gap-3">
                <Button asChild variant="secondary" disabled={status === 'loading'}>
                    <Link href="/dashboard">Keep me subscribed</Link>
                </Button>
                <Button
                    type="button"
                    className="yellow-btn"
                    disabled={status === 'loading'}
                    onClick={handleUnsubscribe}
                >
                    {status === 'loading' ? 'Unsubscribing...' : 'Unsubscribe'}
                </Button>
            </div>
        </div>
    );
};

export default UnsubscribeConfirm;
