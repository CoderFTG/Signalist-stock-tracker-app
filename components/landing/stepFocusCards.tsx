'use client';

import { FocusCards, type FocusCard } from '@/components/ui/focus-cards';
import { LANDING_STEPS } from '@/components/landing/data';

const STEP_CARDS: FocusCard[] = LANDING_STEPS.map((step) => ({
    title: `${step.number} · ${step.title}`,
    description: step.description,
}));

const StepFocusCards = () => {
    return <FocusCards cards={STEP_CARDS} />;
};

export default StepFocusCards;
