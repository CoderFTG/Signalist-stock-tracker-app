import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { TAPE_ITEMS, type TapeItem } from './data';

function TapeCard({ item }: { item: TapeItem }) {
    const isUp = item.direction === 'up';
    return (
        <div className="flex items-center gap-3 rounded-lg border border-gray-600 bg-gray-800 px-4 py-2.5">
            <span className="font-mono text-sm font-medium text-gray-100">{item.symbol}</span>
            <span
                className={`flex items-center gap-1 font-mono text-sm ${
                    isUp ? 'text-teal-400' : 'text-red-500'
                }`}
            >
                {isUp ? (
                    <ArrowUpRight className="h-3.5 w-3.5" />
                ) : (
                    <ArrowDownRight className="h-3.5 w-3.5" />
                )}
                {item.change}
            </span>
        </div>
    );
}

// Signature element: an ambient "signal tape" that scrolls the live pulse of the
// market. Pure CSS animation, paused automatically for reduced-motion users.
function SignalTape() {
    // Duplicate the list so the -50% translate loops seamlessly.
    const loop = [...TAPE_ITEMS, ...TAPE_ITEMS];

    return (
        <div className="lp-tape-mask w-full overflow-hidden" aria-hidden="true">
            <div className="lp-tape-track">
                {loop.map((item, index) => (
                    <TapeCard key={`${item.symbol}-${index}`} item={item} />
                ))}
            </div>
        </div>
    );
}

export default SignalTape;
