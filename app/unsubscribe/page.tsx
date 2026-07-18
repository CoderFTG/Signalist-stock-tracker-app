import Link from "next/link";
import { verifyUnsubscribeToken } from "@/lib/unsubscribe";
import UnsubscribeConfirm from "@/components/UnsubscribeConfirm";

export const dynamic = 'force-dynamic';

interface UnsubscribePageProps {
    searchParams: Promise<{ email?: string; token?: string }>;
}

const UnsubscribePage = async ({ searchParams }: UnsubscribePageProps) => {
    const { email = '', token = '' } = await searchParams;
    const isValid = verifyUnsubscribeToken(email, token);

    return (
        <main className="flex min-h-screen items-center justify-center bg-gray-900 px-4 text-gray-400">
            <div className="w-full max-w-md rounded-lg border border-gray-700 bg-gray-800 p-8">
                {isValid ? (
                    <UnsubscribeConfirm email={email} token={token} />
                ) : (
                    <div className="flex flex-col gap-4 text-center">
                        <h1 className="text-2xl font-semibold text-gray-100">Invalid unsubscribe link</h1>
                        <p className="text-sm text-gray-400">
                            This unsubscribe link is invalid or has expired. You can manage your
                            newsletter preference from your account settings.
                        </p>
                        <Link href="/settings" className="text-yellow-500 underline">
                            Go to settings
                        </Link>
                    </div>
                )}
            </div>
        </main>
    );
};

export default UnsubscribePage;
