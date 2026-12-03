import { Link, NavLink } from 'react-router-dom';

function canAnimateNavigation() {
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export default function SiteLink(props) {
    return <Link {...props} viewTransition={canAnimateNavigation()} />;
}

export function SiteNavLink(props) {
    return <NavLink {...props} viewTransition={canAnimateNavigation()} />;
}
