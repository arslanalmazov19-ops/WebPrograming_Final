import { useTranslation } from 'react-i18next';
import ProgramPage, { ProgramLink, ProgramSection } from '../components/program/ProgramPage';
import TopicList from '../components/program/TopicList';
import { aboutIntro, benefits, graduateSkills } from '../data/about';

export default function About() {
    const { t } = useTranslation();
    return (
        <ProgramPage variant="about" title={t('nav.about')} description={t(aboutIntro)}>
            <ProgramSection id="program-benefits" title={t('about.benefits')}>
                <TopicList items={benefits} />
            </ProgramSection>
            <ProgramSection id="graduate-skills" title={t('about.skills')}>
                <p className="program-section-note">{t('about.skillsNote')}</p>
                <TopicList items={graduateSkills} />
            </ProgramSection>
            <ProgramLink to="/curriculum">{t('common.roadmap')}</ProgramLink>
        </ProgramPage>
    );
}
