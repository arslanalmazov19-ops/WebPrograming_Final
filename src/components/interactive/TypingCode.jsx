import { useEffect, useState, useSyncExternalStore } from 'react';

const motionQuery = '(prefers-reduced-motion: reduce)';

function subscribeToMotion(callback) {
    const media = window.matchMedia(motionQuery);
    media.addEventListener('change', callback);
    return () => media.removeEventListener('change', callback);
}

function prefersReducedMotion() {
    return window.matchMedia(motionQuery).matches;
}

export default function TypingCode({ source, language }) {
    const reducedMotion = useSyncExternalStore(subscribeToMotion, prefersReducedMotion);
    const [length, setLength] = useState(0);
    const complete = reducedMotion || length >= source.length;

    useEffect(() => {
        if (complete) return;
        const start = performance.now();

        const step = Math.max(2, Math.ceil(source.length / 36));
        let frame;

        function type(now) {
            const next = Math.min(source.length, Math.floor((now - start) / 34) * step);
            setLength(next);
            if (next < source.length) frame = requestAnimationFrame(type);
        }

        frame = requestAnimationFrame(type);
        return () => cancelAnimationFrame(frame);

    }, [complete, source]);

    return (
        <div className="terminal-code" translate="no">
            <p lang="en" translate="no">{language}</p>
            <pre className={complete ? 'terminal-source' : 'terminal-source terminal-source-typing'}>
                <code className="terminal-source-full">{source}</code>
                {!complete ? <code aria-hidden="true" className="terminal-source-reveal">{source.slice(0, length)}</code> : null}
            </pre>
        </div>
    );
}
