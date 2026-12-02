import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

const copyrightYear = new Date().getFullYear();

function Footer() {
    const { t } = useTranslation();
    return (
        <footer className="footer">
            <h2 lang="en" translate="no">Engineering College</h2>

            <p lang="en" translate="no">Software Engineering</p>

            <Link to="/contacts">{t('nav.contacts')}</Link>

            <p>© {copyrightYear} <span lang="en" translate="no">Engineering College</span></p>
        </footer>
    );
}

export default Footer;