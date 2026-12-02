import { lazy, Suspense } from 'react';
import { useEmiPreferences } from './emiPreferences';

const EmiMascot = lazy(() => import('./EmiMascot'));

export default function EmiSlot(props) {
    const { visible, animate, automaticSpeech } = useEmiPreferences();
    if (!visible) return null;

    return (
        <Suspense fallback={null}>
            <EmiMascot {...props} animate={animate} automaticSpeech={automaticSpeech} />
        </Suspense>
    );
}
