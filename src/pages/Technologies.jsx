import { useTranslation } from 'react-i18next';
import ProgramPage, { ProgramLink, ProgramSection } from '../components/program/ProgramPage';
import TopicList from '../components/program/TopicList';
import EmiSlot from '../components/emi/EmiSlot';
import { technologyGroups } from '../data/technologies';

export default function Technologies() {
    const { t } = useTranslation();
    return (
        <ProgramPage variant="technologies"
            title={t('nav.technologies')}
            description={t('technologies.description')}
            introAccessory={<EmiSlot destination="technologies" />}
        >
            {technologyGroups.map(({ id, title, items }) => (
                <ProgramSection key={id} id={id} title={t(title)}>
                    <TopicList items={items} productNames />
                </ProgramSection>
            ))}
            <ProgramLink to="/curriculum">{t('common.roadmap')}</ProgramLink>
        </ProgramPage>
    );
}
