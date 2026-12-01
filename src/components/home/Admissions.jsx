import { Trans, useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';

export default function Admissions() {
    const { t } = useTranslation();
    return (
        <section className="home-shell home-admissions home-reveal" aria-labelledby="admissions-title">
            <div>
                <h2 id="admissions-title"><Trans i18nKey="home.admissionsTitle" components={{ program: <span lang="en" translate="no" /> }} /></h2>
                <p>{t('home.admissionsDescription')}</p>
            </div>
            <Link className="home-button" to="/contacts">{t('common.contactCollege')}</Link>
        </section>
    );
}
