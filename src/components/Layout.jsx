import { useEffect, useRef } from 'react';
import { Outlet, useLocation, useNavigationType } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';

function Layout() {
    const { pathname } = useLocation();
    const navigationType = useNavigationType();
    const lastPath = useRef(pathname);
    const mainRef = useRef(null);

    useEffect(() => {
        const main = mainRef.current;
        const heading = main.querySelector('h1')?.textContent;
        document.title = heading && heading !== 'Software Engineering'
            ? heading + ' | Software Engineering'
            : 'Software Engineering | Engineering College';

        if (lastPath.current === pathname) return;
        lastPath.current = pathname;
        main.focus({ preventScroll: true });
        if (navigationType !== 'POP') window.scrollTo(0, 0);
    }, [pathname, navigationType]);

    function skipToContent(event) {
        event.preventDefault();
        const main = mainRef.current;
        main.focus({ preventScroll: true });
        main.scrollIntoView({ block: 'start' });
    }

    return (
        <>
            <a className="skip-link" href="#main-content" onClick={skipToContent}>Перейти к содержанию</a>
            <Header />

            <main id="main-content" ref={mainRef} tabIndex={-1}>
                <Outlet />
            </main>

            <Footer />
        </>
    );
}

export default Layout;
