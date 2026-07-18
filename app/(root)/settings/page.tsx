import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { getAuth } from "@/lib/better-auth/auth";
import { getNewsletterPreference } from "@/lib/actions/user.actions";
import NewsletterSettings from "@/components/NewsletterSettings";

export const dynamic = 'force-dynamic';

const SettingsPage = async () => {
    const auth = await getAuth();
    const session = await auth.api.getSession({ headers: await headers() });

    if (!session?.user) redirect('/sign-in');

    const email = session.user.email;
    const preference = await getNewsletterPreference({ email });
    const initialSubscribed = preference.success ? Boolean(preference.subscribed) : true;

    return (
        <section className="mx-auto flex max-w-2xl flex-col gap-8">
            <div className="flex flex-col gap-2">
                <h1 className="text-2xl font-semibold text-gray-100">Settings</h1>
                <p className="text-sm text-gray-500">Manage your email and notification preferences.</p>
            </div>

            <div className="flex flex-col gap-4">
                <h2 className="text-lg font-medium text-gray-200">Email preferences</h2>
                <NewsletterSettings email={email} initialSubscribed={initialSubscribed} />
            </div>
        </section>
    );
};

export default SettingsPage;
