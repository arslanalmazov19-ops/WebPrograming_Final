import { Link } from 'react-router-dom';

function NotFound() {
    return (
        <section className="page">
            <h1>404</h1>
            <p>Страница не найдена.</p>
            <Link to="/">Вернуться на главную</Link>
        </section>
    );
}

export default NotFound;