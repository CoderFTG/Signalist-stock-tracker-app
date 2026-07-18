'use client';

import { GlareCard } from '@/components/ui/glare-card';
import { LANDING_FEATURES } from '@/components/landing/data';

const FeatureGlareCards = () => {
    return (
        <div className="flex flex-wrap items-center justify-center gap-6">
            {LANDING_FEATURES.map(({ icon: Icon, title, description }) => (
                <GlareCard key={title} className="flex flex-col justify-between p-8">
                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-yellow-500/10 text-yellow-500 ring-1 ring-yellow-500/20">
                        <Icon className="h-6 w-6" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold text-white">{title}</h3>
                        <p className="mt-3 text-sm leading-relaxed text-slate-300">{description}</p>
                    </div>
                </GlareCard>
            ))}
        </div>
    );
};

export default FeatureGlareCards;
