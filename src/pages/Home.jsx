import { Link } from 'react-router-dom';

function Home() {
    return (
        <section className="hero">
            <div className="hero-content">
                <p>ENGINEERING COLLEGE</p>

                <h1>Software Engineering</h1>

                <p>
                    Изучай программирование, создавай проекты
                    и развивай технологии будущего.
                </p>

                <div className="hero-buttons">
                    <Link to="/contacts" className="btn">
                        Поступить
                    </Link>

                    <Link to="/curriculum" className="btn-outline">
                        Учебный план
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default Home;