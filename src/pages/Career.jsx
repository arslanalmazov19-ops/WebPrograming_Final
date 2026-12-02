import { useTranslation } from 'react-i18next';
import { ProgramLink, ProgramSection } from '../components/program/ProgramPage';
import EditorialPage from '../components/content/EditorialPage';
import { EntryList } from '../components/content/ContentLists';
import { careerRoles, careerSkills, internships, partners } from '../data/career';

export default function Career() {
    const { t } = useTranslation();
    return (
        <EditorialPage variant="career"
            title={t('nav.career')}
            description={t('career.description')}
        >
            <div className="career-overview editorial-reveal">
                <ProgramSection id="career-roles" title={t('career.roles')}>
                    <dl className="career-roles">
                        {careerRoles.map(({ title, description, skills }) => (
                            <div key={title}>
                                <dt>{t(title)}</dt>
                                <dd>{t(description)}</dd>
                                <dd className="career-role-skills"><strong>{t('career.usefulSkills')}</strong> {t(skills)}</dd>
                            </div>
                        ))}
                    </dl>
                </ProgramSection>
                <ProgramSection id="career-skills" title={t('career.skills')}>
                    <ul className="career-checklist">
                        {careerSkills.map(skill => <li key={skill}>{t(skill)}</li>)}
                    </ul>
                    <ProgramLink to="/technologies">{t('career.tools')}</ProgramLink>
                </ProgramSection>
            </div>
            <div className="editorial-reveal">
                <ProgramSection id="career-partners" title={t('career.partners')}>
                    <EntryList entries={partners} kind="partner" emptyMessage={t('career.partnersEmpty')} />
                </ProgramSection>
                <ProgramSection id="career-internships" title={t('career.internships')}>
                    <EntryList entries={internships} emptyMessage={t('career.internshipsEmpty')} layout="rows" />
                </ProgramSection>
            </div>
        </EditorialPage>
    );
}
