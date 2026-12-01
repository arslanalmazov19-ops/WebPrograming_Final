import { Link } from 'react-router-dom';
import '../../styles/program.css';

export default function ProgramPage({ title, description, children }) {
    return (
        <div className="program-page">
            <header className="program-intro">
                <h1>{title}</h1>
                <p>{description}</p>
            </header>
            {children}
        </div>
    );
}

export function ProgramSection({ id, title, children }) {
    return (
        <section className="program-section" aria-labelledby={id}>
            <h2 id={id}>{title}</h2>
            {children}
        </section>
    );
}

export function ProgramLink({ to, children }) {
    return <Link className="program-link" to={to}>{children}</Link>;
}
