import { useEffect, useRef } from 'react';
import ProgramPage from '../program/ProgramPage';
import '../../styles/editorial.css';

export default function EditorialPage({ title, description, children }) {
    const pageRef = useRef(null);

    useEffect(() => {
        if (!('IntersectionObserver' in window)) return;

        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('editorial-visible');
                observer.unobserve(entry.target);
            }
        });
        pageRef.current.querySelectorAll('.editorial-reveal').forEach(section => observer.observe(section));
        return () => observer.disconnect();
    }, []);

    return (
        <div className="editorial-page" ref={pageRef}>
            <ProgramPage title={title} description={description}>{children}</ProgramPage>
        </div>
    );
}
