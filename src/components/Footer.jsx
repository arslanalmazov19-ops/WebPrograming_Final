import { Link } from 'react-router-dom';

function Footer() {
    return (
        <footer className="footer">
            <h2>Engineering College</h2>

            <p>Software Engineering</p>

            <Link to="/contacts">Контакты</Link>

            <p>© {new Date().getFullYear()} Engineering College</p>
        </footer>
    );
}

export default Footer;