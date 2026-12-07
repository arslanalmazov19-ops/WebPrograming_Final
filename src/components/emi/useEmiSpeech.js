import i18n from 'i18next';
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';

const priorities = {
    ambient: 0, welcome: 1, demo: 2, success: 2, unknown: 2,
    quizStart: 3, quizEnd: 3, sleep: 2, awake: 3,
    tap: 2, quizTap: 2, tickle: 2
};

export default function useEmiSpeech({ automatic, sleeping, quizActive }) {
    const [speech, setSpeech] = useState(null);
    const current = useRef(null);
    const lastByGroup = useRef(new Map());
    const timer = useRef(null);
    const nextId = useRef(0);
    const enabled = useRef(automatic);
    useLayoutEffect(() => {
        enabled.current = automatic;
    }, [automatic]);

    const clear = useCallback(() => {
        window.clearTimeout(timer.current);
        current.current = null;
        setSpeech(null);
    }, []);

    const speak = useCallback((group, { manual = false } = {}) => {
        if (!enabled.current && !manual) return;
        const priority = priorities[group];
        if (current.current && (priority < current.current.priority || current.current.group === group)) return;

        const phrases = i18n.t('speech.' + group, { ns: 'mascot', returnObjects: true });
        const previous = lastByGroup.current.get(group);
        const choices = phrases.map((_, index) => 'speech.' + group + '.' + index).filter(key => key !== previous);
        if (!choices.length) return;

        const key = choices[Math.floor(Math.random() * choices.length)];
        const message = i18n.t(key, { ns: 'mascot' });
        const duration = Math.min(7_000, Math.max(4_000, 3_500 + Array.from(message).length * 65));
        const scene = { id: ++nextId.current, key, group, priority, manual, duration, started: performance.now() };
        window.clearTimeout(timer.current);
        current.current = scene;
        lastByGroup.current.set(group, key);
        setSpeech(scene);
        timer.current = window.setTimeout(clear, duration);
    }, [clear]);

    useEffect(() => {
        speak('welcome');
        return () => {
            window.clearTimeout(timer.current);
            current.current = null;
        };
    }, [speak]);

    useEffect(() => {
        if (sleeping || (!automatic && !current.current?.manual) || (quizActive && current.current?.group === 'ambient')) clear();
    }, [automatic, sleeping, quizActive, clear]);

    useEffect(() => {
        if (!automatic || sleeping || quizActive) return;
        let ambientTimer;
        function schedule() {
            ambientTimer = window.setTimeout(() => {
                if (document.visibilityState === 'visible' && !current.current) speak('ambient');
                schedule();
            }, 25_000 + Math.floor(Math.random() * 35_001));
        }
        schedule();
        return () => window.clearTimeout(ambientTimer);
    }, [automatic, quizActive, sleeping, speak]);

    return { speech: sleeping || (!automatic && !speech?.manual) ? null : speech, speak };
}

