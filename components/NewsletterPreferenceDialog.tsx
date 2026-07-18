'use client';

import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { updateNewsletterPreference } from "@/lib/actions/user.actions";

interface NewsletterPreferenceDialogProps {
    open: boolean;
    email: string;
    // Called once the user has made (and we've saved) their choice.
    onComplete: () => void;
}

const NewsletterPreferenceDialog = ({ open, email, onComplete }: NewsletterPreferenceDialogProps) => {
    const [isSaving, setIsSaving] = useState(false);

    const handleChoice = async (subscribed: boolean) => {
        setIsSaving(true);
        try {
            const result = await updateNewsletterPreference({ email, subscribed });

            if (result.success) {
                toast.success(
                    subscribed
                        ? "You're subscribed to the Signalist newsletter."
                        : "No problem, you won't receive the newsletter."
                );
            } else {
                toast.error('Could not save your preference', {
                    description: result.error || 'Please try again later.',
                });
            }
        } catch (e) {
            console.error('Failed to update newsletter preference:', e);
            toast.error('Could not save your preference', {
                description: 'Please try again later.',
            });
        } finally {
            setIsSaving(false);
            onComplete();
        }
    };

    return (
        <Dialog open={open}>
            {/* No close button: the user must make an explicit choice */}
            <DialogContent showCloseButton={false} className="sm:max-w-md">
                <DialogHeader>
                    <DialogTitle>Stay in the loop?</DialogTitle>
                    <DialogDescription>
                        Get a daily market news summary tailored to your watchlist, straight to your inbox.
                        You can change this anytime.
                    </DialogDescription>
                </DialogHeader>
                <DialogFooter>
                    <Button
                        type="button"
                        variant="secondary"
                        disabled={isSaving}
                        onClick={() => handleChoice(false)}
                    >
                        No thanks
                    </Button>
                    <Button
                        type="button"
                        className="yellow-btn"
                        disabled={isSaving}
                        onClick={() => handleChoice(true)}
                    >
                        {isSaving ? 'Saving...' : 'Subscribe me'}
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    );
};

export default NewsletterPreferenceDialog;
