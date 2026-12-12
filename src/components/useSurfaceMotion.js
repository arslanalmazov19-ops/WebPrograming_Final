import { useEffect } from 'react';

const surfaces = '.home-hero, .program-intro-technologies, .home-features li:has(> h3 > a)';

export default function useSurfaceMotion(ref, pathname) {
    useEffect(() => {
        const main = ref.current;
        const media = window.matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
        let surface, point, frame;

        function clear() {
            window.cancelAnimationFrame(frame);
            frame = null;
            surface?.style.removeProperty('--surface-x');
            surface?.style.removeProperty('--surface-y');
            surface = null;
        }

        function draw() {
            frame = null;
            const { left, top, width, height } = surface.getBoundingClientRect();
            surface.style.setProperty('--surface-x', ((point.clientX - left) / width - .5) * 26 + 'px');
            surface.style.setProperty('--surface-y', ((point.clientY - top) / height - .5) * 20 + 'px');
        }

        function track(event) {
            const target = event.target.closest(surfaces);
            if (target !== surface) {
                clear();
                surface = target;
            }
            if (!surface) return;
            point = event;
            if (frame == null) frame = window.requestAnimationFrame(draw);
        }

        function configure() {
            main.removeEventListener('pointermove', track);
            clear();
            if (media.matches) main.addEventListener('pointermove', track, { passive: true });
        }

        configure();
        main.addEventListener('pointerleave', clear);
        media.addEventListener('change', configure);
        return () => {
            main.removeEventListener('pointermove', track);
            main.removeEventListener('pointerleave', clear);
            media.removeEventListener('change', configure);
            clear();
        };
    }, [ref, pathname]);
}
