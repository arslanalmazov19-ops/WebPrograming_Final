import { useTranslation } from 'react-i18next';
import { useEffect, useLayoutEffect, useRef } from 'react';
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import useSurfaceMotion from './useSurfaceMotion';

function Layout() {
    const { t, i18n } = useTranslation();
    const { pathname, hash } = useLocation();
    const lastPath = useRef(pathname);
    const mainRef = useRef(null);

    useEffect(() => {
        const heading = mainRef.current.querySelector('h1')?.textContent;
        document.documentElement.lang = i18n.resolvedLanguage;
        document.title = pathname === '/'
            ? t('common.title')
            : heading === '404' ? t('notFound.title') : t('common.pageTitle', { page: heading });
    }, [pathname, t, i18n.resolvedLanguage]);

    useLayoutEffect(() => {
        const main = mainRef.current;

        if (lastPath.current === pathname) return;
        lastPath.current = pathname;
        const anchor = hash ? document.getElementById(hash.slice(1)) : null;
        (anchor?.hasAttribute('tabindex') ? anchor : main).focus({ preventScroll: true });
    }, [pathname, hash]);

    useSurfaceMotion(mainRef, pathname);

    useEffect(() => {
        if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

        const observer = new IntersectionObserver(entries => {
            for (const entry of entries) {
                if (!entry.isIntersecting) continue;
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        }, { rootMargin: '0px 0px -30px' });
        mainRef.current.querySelectorAll(
            '.home-reveal, .editorial-reveal, .roadmap, .program-section:not(.editorial-reveal .program-section)'
        ).forEach(section => observer.observe(section));
        return () => observer.disconnect();
    }, [pathname]);

    function skipToContent(event) {
        event.preventDefault();
        const main = mainRef.current;
        main.focus({ preventScroll: true });
        main.scrollIntoView({ block: 'start' });
    }

    return (
        <>
            <a className="skip-link" href="#main-content" onClick={skipToContent}>{t('common.skip')}</a>
            <Header />

            <main id="main-content" ref={mainRef} tabIndex={-1}>
                <div className="route-content" key={pathname}><Outlet /></div>
            </main>

            <Footer />
            <ScrollRestoration />
        </>
    );
}

export default Layout;
