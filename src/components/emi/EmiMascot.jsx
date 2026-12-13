import { useCallback, useImperativeHandle, useLayoutEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import EmiArtwork from './EmiArtwork';
import EmiSpeechBubble from './EmiSpeechBubble';
import useEmiBehavior from './useEmiBehavior';
import useEmiSpeech from './useEmiSpeech';
import useHomeEmiCorner from './useHomeEmiCorner';
import useEmiPointer, { useReducedMotion } from './useEmiPointer';
import '../../styles/emi.css';

function useDock(destination, motion) {
    const [dock, setDock] = useState(destination);
    const previousDock = useRef(dock);
    const ref = useRef(null);

    if (!motion && dock !== destination) setDock(destination);

    useLayoutEffect(() => {
        if (!motion) {
            previousDock.current = destination;
            return;
        }

        if (dock !== destination) {
            const exit = ref.current.animate(
                [{ opacity: 1, transform: 'translateY(0)' }, { opacity: 0, transform: 'translateY(-8px)' }],
                { duration: 125, easing: 'ease-in', fill: 'forwards' }
            );
            exit.onfinish = () => setDock(destination);
            return () => exit.cancel();
        }

        if (previousDock.current !== dock) {
            previousDock.current = dock;
            const arrival = ref.current.animate(
                [{ opacity: 0, transform: 'translateY(-9px)' }, { opacity: 1, transform: 'translateY(0)' }],
                { duration: 245, easing: 'ease-out' }
            );
            return () => arrival.cancel();
        }
    }, [destination, dock, motion]);

    return { dock: motion ? dock : destination, ref };
}

export default function EmiMascot({ ref, animate = true, destination = 'terminal', automaticSpeech = true, quizActive = false }) {
    const { t, i18n } = useTranslation('mascot');
    const artworkRef = useRef(null);
    const speechHandler = useRef(null);
    const onSpeech = useCallback(group => speechHandler.current?.(group), []);
    const { mood, reactTo, tap } = useEmiBehavior(onSpeech, automaticSpeech && !quizActive);
    const sleeping = mood.state === 'sleeping';
    const { speech, speak } = useEmiSpeech({ automatic: automaticSpeech, sleeping, quizActive });
    const reducedMotion = useReducedMotion();
    const motion = animate && !reducedMotion;
    const { dock, ref: dockRef } = useDock(destination, motion);

    useLayoutEffect(() => {
        speechHandler.current = speak;
    }, [speak]);
    useImperativeHandle(ref, () => ({ reactTo }), [reactTo]);
    useEmiPointer(artworkRef, motion && !sleeping);
    useHomeEmiCorner(dockRef, destination === 'home', i18n.resolvedLanguage, speech?.id);

    function greet() {
        const reaction = tap();
        if (reaction) speak(reaction === 'tap' && dock === 'challenge' ? 'quizTap' : reaction, { manual: true });
    }

    const message = speech ? t(speech.key) : '';

    return (
        <div className="emi-mascot" ref={dockRef} data-dock={dock} data-state={mood.state} data-motion={motion}>
            <div className="emi-artwork" ref={artworkRef}>
                <button className="emi-character" type="button" aria-label={t('tap')} onClick={greet} />
                <EmiArtwork state={mood.state} />
            </div>
            <span className="interactive-sr" role="status" aria-atomic="true">{message}</span>
            {speech ? <EmiSpeechBubble key={speech.id} message={message} speech={speech} motion={motion} /> : null}
        </div>
    );
}
