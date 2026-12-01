import { Link } from 'react-router-dom';

export default function Admissions() {
    return (
        <section className="home-shell home-admissions home-reveal" aria-labelledby="admissions-title">
            <div>
                <h2 id="admissions-title">Поступление на <span lang="en" translate="no">Software Engineering</span></h2>
                <p>Свяжись с колледжем, чтобы узнать об условиях поступления и задать вопросы о направлении.</p>
            </div>
            <Link className="home-button" to="/contacts">Связаться с колледжем</Link>
        </section>
    );
}
