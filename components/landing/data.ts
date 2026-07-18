import {
    Activity,
    Bell,
    Building2,
    Sparkles,
    SlidersHorizontal,
    Star,
    type LucideIcon,
} from 'lucide-react';

export type LandingFeature = {
    icon: LucideIcon;
    title: string;
    description: string;
};

export const LANDING_FEATURES: LandingFeature[] = [
    {
        icon: Activity,
        title: 'Real-time market tracking',
        description:
            'Live prices, sector heatmaps, and interactive charts powered by TradingView, all in one dark, focused workspace.',
    },
    {
        icon: Star,
        title: 'A watchlist that works',
        description:
            'Follow the stocks you care about and see price, daily change, market cap, and P/E at a glance.',
    },
    {
        icon: Bell,
        title: 'Price alerts that reach you',
        description:
            'Set upper and lower thresholds on any symbol and get notified the moment a stock crosses your line.',
    },
    {
        icon: Sparkles,
        title: 'AI daily digest',
        description:
            'Every morning, a plain-English summary of the news that moves your watchlist, written to be understood in a minute.',
    },
    {
        icon: Building2,
        title: 'Deep company insights',
        description:
            'Financials, technical analysis, and company profiles for every symbol you open, no extra tabs required.',
    },
    {
        icon: SlidersHorizontal,
        title: 'Tuned to your goals',
        description:
            'Share your goals, risk tolerance, and preferred sectors once, and Signalist tailors the experience around them.',
    },
];

export type LandingStep = {
    number: string;
    title: string;
    description: string;
};

export const LANDING_STEPS: LandingStep[] = [
    {
        number: '01',
        title: 'Sign up & personalize',
        description:
            'Tell us your investment goals, risk tolerance, and the industries you follow. It takes about a minute.',
    },
    {
        number: '02',
        title: 'Build your watchlist',
        description:
            'Search any ticker and add it to your list. Set price alerts on the moves that matter to you.',
    },
    {
        number: '03',
        title: 'Get signals & digests',
        description:
            'Watch live prices on your dashboard and let the AI digest brief you on your stocks every morning.',
    },
];

export type TapeItem = {
    symbol: string;
    change: string;
    direction: 'up' | 'down';
};

// Illustrative ticker tape for the hero signature. Static, on-brand sample data.
export const TAPE_ITEMS: TapeItem[] = [
    { symbol: 'AAPL', change: '+1.24%', direction: 'up' },
    { symbol: 'TSLA', change: '-0.86%', direction: 'down' },
    { symbol: 'NVDA', change: '+3.11%', direction: 'up' },
    { symbol: 'MSFT', change: '+0.52%', direction: 'up' },
    { symbol: 'AMZN', change: '-1.03%', direction: 'down' },
    { symbol: 'META', change: '+2.47%', direction: 'up' },
    { symbol: 'GOOGL', change: '+0.91%', direction: 'up' },
    { symbol: 'NFLX', change: '-0.34%', direction: 'down' },
    { symbol: 'AMD', change: '+1.78%', direction: 'up' },
    { symbol: 'COIN', change: '-2.12%', direction: 'down' },
    { symbol: 'SHOP', change: '+1.36%', direction: 'up' },
    { symbol: 'UBER', change: '+0.64%', direction: 'up' },
];
