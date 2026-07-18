import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import { headers } from 'next/headers';
import { redirect } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { getAuth } from '@/lib/better-auth/auth';
import LandingNav from '@/components/landing/landingNav';
import SignalTape from '@/components/landing/signalTape';
import { ContainerScroll } from '@/components/ui/container-scroll-animation';
import { SparklesCore } from '@/components/ui/sparkles';
import FeatureGlareCards from '@/components/landing/featureGlareCards';
import StepFocusCards from '@/components/landing/stepFocusCards';

export const dynamic = 'force-dynamic';

export default async function LandingPage() {
    const auth = await getAuth();
    const session = await auth.api.getSession({ headers: await headers() });

    // Signed-in visitors go straight to the app.
    if (session?.user) redirect('/dashboard');

    return (
        <main className="min-h-screen bg-gray-900 text-gray-400">
            <LandingNav />

            {/* Hero */}
            <section className="lp-glow relative overflow-hidden">
                {/* Sparkle starfield backdrop */}
                <div className="pointer-events-none absolute inset-0 z-0 mask-[radial-gradient(ellipse_at_center,white_5%,transparent_75%)]">
                    <SparklesCore
                        id="hero-sparkles"
                        background="transparent"
                        minSize={0.4}
                        maxSize={1}
                        particleDensity={90}
                        speed={1.4}
                        particleColor="#FFFFFF"
                        className="h-full w-full"
                    />
                </div>

                <div className="container relative z-20 flex flex-col items-center gap-8 py-20 text-center md:py-28">
                    <span className="lp-eyebrow">Real-time market signals</span>
                    <h1 className="max-w-4xl text-4xl font-bold leading-tight tracking-tight text-gray-100 md:text-6xl">
                        See the signal <br className="hidden sm:block" />
                        before the noise.
                    </h1>
                    <p className="max-w-2xl text-lg leading-relaxed text-gray-400 md:text-xl">
                        Signalist tracks real-time prices, sends alerts the moment a stock crosses your line, and
                        delivers an AI market digest built around the companies you actually follow.
                    </p>
                    <div className="flex flex-col items-center gap-3 sm:flex-row">
                        <Link href="/sign-up" className="yellow-btn flex items-center gap-2 px-7">
                            Get started free
                            <ArrowRight className="h-4 w-4" />
                        </Link>
                        <Link
                            href="/sign-in"
                            className="flex h-12 items-center rounded-lg border border-gray-600 px-7 font-medium text-gray-100 transition-colors hover:border-yellow-500/50 hover:text-yellow-500"
                        >
                            Sign in
                        </Link>
                    </div>
                    <p className="font-mono text-xs uppercase tracking-wider text-gray-500">
                        Free to start · No credit card required
                    </p>
                </div>

                {/* Signature: scrolling signal tape */}
                <div className="relative z-10 pb-14">
                    <SignalTape />
                </div>
            </section>

            {/* Product preview with scroll animation */}
            <section className="-mt-10 flex flex-col overflow-hidden">
                <ContainerScroll
                    titleComponent={
                        <>
                            <span className="lp-eyebrow">See it in action</span>
                            <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-100 md:text-5xl">
                                Your entire market, <br />
                                <span className="text-yellow-500">one dashboard.</span>
                            </h2>
                        </>
                    }
                >
                    <Image
                        src="/assets/images/dashboard.png"
                        alt="The Signalist dashboard showing market overview, heatmap and live quotes"
                        width={1440}
                        height={1150}
                        className="mx-auto h-full w-full rounded-2xl object-cover object-top-left"
                        draggable={false}
                        priority
                    />
                </ContainerScroll>
            </section>

            {/* Features */}
            <section className="border-t border-gray-800 py-20 md:py-28">
                <div className="container">
                    <div className="mb-14 max-w-2xl">
                        <span className="lp-eyebrow">Everything you need</span>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-100 md:text-4xl">
                            Built for decisions, not distraction.
                        </h2>
                    </div>
                    <FeatureGlareCards />
                </div>
            </section>

            {/* How it works */}
            <section className="border-t border-gray-800 py-20 md:py-28">
                <div className="container">
                    <div className="mb-14 max-w-2xl">
                        <span className="lp-eyebrow">How it works</span>
                        <h2 className="mt-4 text-3xl font-bold tracking-tight text-gray-100 md:text-4xl">
                            From sign-up to signal in three steps.
                        </h2>
                    </div>
                    <StepFocusCards />
                </div>
            </section>

            {/* Final CTA */}
            <section className="container pb-20 md:pb-28">
                <div className="grid grid-cols-1 items-center gap-10 rounded-2xl border border-dashed border-gray-700 bg-gray-900/50 p-8 md:grid-cols-[1.7fr_1fr] md:gap-0 md:p-12">
                    {/* Left: headline + actions */}
                    <div className="md:border-r md:border-dashed md:border-gray-700 md:pr-12">
                        <h2 className="text-3xl font-bold leading-[1.15] tracking-tight text-gray-100 md:text-[2.5rem]">
                            Trade with an edge, not a hunch.
                        </h2>
                        <h2 className="mt-2 text-3xl font-bold leading-[1.15] tracking-tight text-gray-100 md:text-[2.5rem]">
                            Real-time <span className="text-sky-400">alerts</span> and an AI digest for the stocks you{' '}
                            <span className="text-yellow-500">actually follow</span>.
                        </h2>
                        <div className="mt-8 flex flex-wrap items-center gap-3">
                            <Link href="/sign-up" className="yellow-btn flex items-center gap-2 px-6">
                                Get started
                                <ArrowRight className="h-4 w-4" />
                            </Link>
                            <Link
                                href="/sign-in"
                                className="flex h-12 items-center rounded-lg border border-gray-600 px-6 font-medium text-gray-100 transition-colors hover:border-yellow-500/50 hover:text-yellow-500"
                            >
                                Sign in
                            </Link>
                        </div>
                    </div>

                    {/* Right: testimonial */}
                    <div className="md:pl-12">
                        <blockquote className="text-base leading-relaxed text-gray-300">
                            &ldquo;Signalist turned my watchlist into a winning list. The alerts are spot-on, and I
                            feel more confident making moves in the market.&rdquo;
                        </blockquote>
                        <div className="mt-5">
                            <p className="font-bold text-gray-100">Jonah Morgan</p>
                            <p className="text-sm text-gray-500">Retail Investor</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="border-t border-gray-800">
                <div className="container flex flex-col items-center justify-between gap-6 py-10 md:flex-row">
                    <div className="flex flex-col items-center gap-3 md:items-start">
                        <Image
                            src="/assets/icons/logo.svg"
                            alt="Signalist"
                            width={130}
                            height={30}
                            className="h-7 w-auto"
                        />
                        <p className="max-w-xs text-center text-sm text-gray-500 md:text-left">
                            Track markets, catch signals, and make smarter moves.
                        </p>
                    </div>
                    <nav className="flex items-center gap-6 text-sm font-medium">
                        <Link href="/sign-in" className="footer-link">
                            Sign in
                        </Link>
                        <Link href="/sign-up" className="footer-link">
                            Get started
                        </Link>
                    </nav>
                </div>
                <div className="border-t border-gray-800">
                    <div className="container flex flex-col items-center justify-between gap-2 py-5 text-xs text-gray-500 md:flex-row">
                        <p>© {new Date().getFullYear()} Signalist. All rights reserved.</p>
                        <p>For informational purposes only. Not financial advice.</p>
                    </div>
                </div>
            </footer>
        </main>
    );
}
