import { useLayoutEffect } from 'react';

// Keep the pet in the banner's right-hand whitespace, even when the editor wraps.
export default function useHomeEmiCorner(ref, enabled, language, speechId) {
    useLayoutEffect(() => {
        if (!enabled) return;
        const pet = ref.current;
        const banner = pet.parentElement;
        let frame;

        function place() {
            const bannerBox = banner.getBoundingClientRect();
            const { width, height, left } = pet.getBoundingClientRect();
            const speechWidth = Math.min(140, window.innerWidth * .42);
            const gap = 9;
            const range = document.createRange();
            const walker = document.createTreeWalker(banner, NodeFilter.SHOW_TEXT);
            const occupied = [...banner.querySelectorAll('a, button:not(.emi-character)')].map(node => node.getBoundingClientRect());
            for (let node = walker.nextNode(); node; node = walker.nextNode()) {
                if (pet.contains(node) || !node.textContent.trim()) continue;
                range.selectNodeContents(node);
                occupied.push(...range.getClientRects());
            }

            const intersects = (x, y, w, h) => occupied.some(rect =>
                rect.width > 0 && rect.height > 0 && x < rect.right + 2 && x + w > rect.left - 2
                && y < rect.bottom + 2 && y + h > rect.top - 2
            );
            const narrow = window.innerWidth <= 430;
            const bubble = pet.querySelector('.emi-tip')?.getBoundingClientRect();
            const bubbleWidth = bubble?.width ?? (narrow ? Math.min(96, speechWidth) : speechWidth);
            const bubbleHeight = bubble?.height ?? (narrow ? 38 : 34);
            const bottom = bannerBox.bottom - height - 4;
            for (let y = bottom; y > bannerBox.top + gap + bubbleHeight; y -= 2) {
                if (intersects(left, y - 4, width, height + 4)) continue;
                if (intersects(left + width - bubbleWidth, y - gap - bubbleHeight, bubbleWidth, bubbleHeight)) continue;
                pet.style.setProperty('--emi-home-bottom', (bannerBox.bottom - y - height) + 'px');
                return;
            }
        }

        function schedule() {
            window.cancelAnimationFrame(frame);
            frame = window.requestAnimationFrame(place);
        }

        place();
        const observer = new ResizeObserver(schedule);
        observer.observe(banner);
        window.addEventListener('resize', schedule, { passive: true });
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', schedule);
            window.cancelAnimationFrame(frame);
        };
    }, [enabled, language, ref, speechId]);
}
