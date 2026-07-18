import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

function LandingNav() {
    return (
        <header className="sticky top-0 z-50 border-b border-gray-800 bg-gray-900/80 backdrop-blur-md">
            <div className="container flex h-[70px] items-center justify-between">
                <Link href="/" aria-label="Signalist home">
                    <Image
                        src="/assets/icons/logo.svg"
                        alt="Signalist"
                        width={140}
                        height={32}
                        className="h-8 w-auto"
                        priority
                    />
                </Link>

                <div className="flex items-center gap-2 sm:gap-4">
                    <Link
                        href="/sign-in"
                        className="rounded-lg px-3 py-2 text-sm font-medium text-gray-400 transition-colors hover:text-yellow-500 sm:px-4"
                    >
                        Sign in
                    </Link>
                    <Link
                        href="/sign-up"
                        className="yellow-btn flex items-center px-4 h-10! text-sm sm:px-5"
                    >
                        Get started
                    </Link>
                </div>
            </div>
        </header>
    );
}

export default LandingNav;
