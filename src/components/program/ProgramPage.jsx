import Link from '../SiteLink';
import PageIntro from './PageIntro';
import '../../styles/program.css';

export default function ProgramPage({ title, description, variant, introAccessory, children }) {
    return (
        <div className={'program-page program-page-' + (variant ?? 'article')}>
            <PageIntro title={title} description={description} variant={variant}>{introAccessory}</PageIntro>
            {children}
        </div>
    );
}

export function ProgramSection({ id, title, focusableHeading, children }) {
    return (
        <section className="program-section" aria-labelledby={id}>
            <h2 id={id} tabIndex={focusableHeading ? -1 : undefined}>{title}</h2>
            {children}
        </section>
    );
}

export function ProgramLink({ to, children }) {
    return <Link className="program-link" to={to}>{children}</Link>;
}
