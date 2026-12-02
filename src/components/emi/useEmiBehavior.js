import { useCallback, useEffect, useRef, useState } from 'react';

const inactivityMs = 60_000;
const sleepWarningMs = 6_000;
const tapWindowMs = 2_500;
const reactionGapMs = 350;
const resting = { state: 'idle', line: 'idle' };
const greeting = { state: 'greeting', line: 'greeting' };
const sleeping = { state: 'sleeping', line: 'sleeping' };
const typing = { state: 'typing', line: 'typing' };
const coding = { state: 'coding', line: 'coding' };
const loadingCode = { state: 'loading', line: 'loading' };

export default function useEmiBehavior(speak, greetOnMount) {
    const [activity, setActivity] = useState(() => greetOnMount ? greeting : resting);
    const [reaction, setReaction] = useState(null);
    const active = useRef(activity);
    const activityTimer = useRef(null);
    const reactionTimer = useRef(null);
    const sleepTimer = useRef(null);
    const panel = useRef('terminal');
    const nextReactionAt = useRef(new Map());
    const taps = useRef([]);
    const lastActivity = useRef(0);
    const warned = useRef(false);

    const showActivity = useCallback((scene, duration, after) => {
        window.clearTimeout(activityTimer.current);
        activityTimer.current = duration ? window.setTimeout(after, duration) : null;
        active.current = scene;
        setActivity(scene);
    }, []);

    const dismissReaction = useCallback(() => {
        window.clearTimeout(reactionTimer.current);
        reactionTimer.current = null;
        setReaction(null);
    }, []);

    const showReaction = useCallback((scene, duration, after = dismissReaction) => {
        window.clearTimeout(reactionTimer.current);
        setReaction(scene);
        reactionTimer.current = window.setTimeout(after, duration);
    }, [dismissReaction]);

    const permit = useCallback((key, duration) => {
        const now = performance.now();
        if (now < (nextReactionAt.current.get(key) ?? 0)) return false;
        nextReactionAt.current.set(key, now + duration + reactionGapMs);
        return true;
    }, []);

    const checkInactivity = useCallback(function checkInactivity() {
        const remaining = inactivityMs - (performance.now() - lastActivity.current);
        if (remaining > 0) {
            if (remaining <= sleepWarningMs && !warned.current) {
                warned.current = true;
                if (active.current.state !== 'sleeping') speak('sleep');
            }
            sleepTimer.current = window.setTimeout(checkInactivity, warned.current ? remaining : remaining - sleepWarningMs);
            return;
        }
        sleepTimer.current = null;
        taps.current = [];
        dismissReaction();
        showActivity(sleeping);
    }, [dismissReaction, showActivity, speak]);

    const recordActivity = useCallback(() => {
        lastActivity.current = performance.now();
        warned.current = false;
        if (active.current.state === 'sleeping') {
            showActivity({ state: 'idle', line: 'awake' });
            speak('awake');
        }
        if (sleepTimer.current === null) sleepTimer.current = window.setTimeout(checkInactivity, inactivityMs - sleepWarningMs);
    }, [checkInactivity, showActivity, speak]);

    const rest = useCallback(() => showActivity(resting), [showActivity]);

    const reactTo = useCallback((event, options = {}) => {
        recordActivity();
        if (options.panel && options.panel !== panel.current) {
            panel.current = options.panel;
            dismissReaction();
            rest();
        }

        switch (event) {
            case 'typing':
                if (active.current !== coding && active.current !== loadingCode) showActivity(typing, 3_000, rest);
                break;
            case 'draftCleared':
                if (active.current.state === 'typing') rest();
                break;
            case 'demo':
                if (active.current === coding || active.current === loadingCode) break;
                dismissReaction();
                speak('demo');
                showActivity(loadingCode, 180, () => showActivity(coding, 1_270, () => {
                    rest();
                    if (permit('success', 2_000)) {
                        showReaction({ state: 'success', line: 'success' }, 2_000);
                    }
                }));
                break;
            case 'success':
            case 'unknown':
                rest();
                if (permit(event, 2_000)) {
                    showReaction({ state: event, line: event }, 2_000);
                    speak(event);
                }
                break;
            case 'quizStart':
                speak('quizStart');
                showActivity({ state: 'thinking', line: 'quiz' }, 950, rest);
                break;
            case 'result':
                if (!permit('result', 3_000)) break;
                rest();
                showReaction({
                    state: 'happy',
                    line: options.total > 0 && options.score === options.total ? 'quizPerfect' : 'quizFinished',
                    score: options.score,
                    total: options.total
                }, 3_000);
                speak('quizEnd');
                break;
            default:
                break;
        }
    }, [dismissReaction, permit, recordActivity, rest, showActivity, showReaction, speak]);

    const tap = useCallback(() => {
        recordActivity();
        const now = performance.now();
        taps.current = [...taps.current.filter(time => now - time <= tapWindowMs), now];

        if (taps.current.length === 5) {
            taps.current = [];
            if (!permit('surprise', 2_300)) return false;
            showReaction({ state: 'surprised', line: 'tickle', expression: 'tickle' }, 800, () => {
                showReaction({ state: 'happy', line: 'laugh' }, 1_500);
            });
            return 'tickle';
        }

        if (now < (nextReactionAt.current.get('surprise') ?? 0) || !permit('tap', 1_400)) return false;
        showReaction({ state: 'happy', line: 'happy' }, 1_400);
        return 'tap';
    }, [permit, recordActivity, showReaction]);

    useEffect(() => {
        recordActivity();
        if (active.current === greeting) activityTimer.current = window.setTimeout(rest, 1_300);
        const events = ['pointermove', 'pointerdown', 'keydown', 'wheel'];
        for (const event of events) window.addEventListener(event, recordActivity, { passive: true });
        return () => {
            for (const event of events) window.removeEventListener(event, recordActivity);
            window.clearTimeout(sleepTimer.current);
            window.clearTimeout(activityTimer.current);
            window.clearTimeout(reactionTimer.current);
            sleepTimer.current = null;
        };
    }, [recordActivity, rest]);

    return { mood: reaction ?? activity, reactTo, tap };
}

