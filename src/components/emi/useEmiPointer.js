import { useEffect, useSyncExternalStore } from 'react';

const motionQuery = '(prefers-reduced-motion: reduce)';

function subscribe(callback) {
    const media = window.matchMedia(motionQuery);
    media.addEventListener('change', callback);
    return () => media.removeEventListener('change', callback);
}

function getSnapshot() {
    return window.matchMedia(motionQuery).matches;
}

export function useReducedMotion() {
    return useSyncExternalStore(subscribe, getSnapshot);
}

export default function useEmiPointer(ref, enabled) {
    useEffect(() => {
        if (!enabled) return;
        const target = ref.current;
        let frame = 0;
        let point;
        const clamp = value => Math.max(-1, Math.min(1, value));

        function update() {
            frame = 0;
            const bounds = target.getBoundingClientRect();
            const x = point ? clamp((point.x - bounds.left - bounds.width * .51) / (bounds.width * .63)) : 0;
            const y = point ? clamp((point.y - bounds.top - bounds.height * .35) / (bounds.height * .62)) : 0;
            target.style.setProperty('--emi-eye-x', (x * 3).toFixed(2) + 'px');
            target.style.setProperty('--emi-eye-y', (y * 2).toFixed(2) + 'px');
            target.style.setProperty('--emi-head-turn', (x * 1.6).toFixed(2) + 'deg');
        }

        function queue(next) {
            point = next;
            if (!frame) frame = window.requestAnimationFrame(update);
        }

        function follow(event) {
            if (event.pointerType === 'mouse' || event.pointerType === 'pen') {
                queue({ x: event.clientX, y: event.clientY });
            }
        }

        function reset() {
            queue(null);
        }

        window.addEventListener('pointermove', follow, { passive: true });
        window.addEventListener('blur', reset);
        document.documentElement.addEventListener('pointerleave', reset);
        return () => {
            window.removeEventListener('pointermove', follow);
            window.removeEventListener('blur', reset);
            document.documentElement.removeEventListener('pointerleave', reset);
            window.cancelAnimationFrame(frame);
            for (const property of ['--emi-eye-x', '--emi-eye-y', '--emi-head-turn']) {
                target.style.removeProperty(property);
            }
        };
    }, [enabled, ref]);
}
