import { useTranslation } from 'react-i18next';
import ProgramPage, { ProgramLink } from '../components/program/ProgramPage';
import Roadmap from '../components/program/Roadmap';
import { curriculum } from '../data/curriculum';

export default function Curriculum() {
    const { t } = useTranslation();
    return (
        <ProgramPage variant="curriculum"
            title={t('nav.curriculum')}
            description={t('curriculum.description')}
        >
            <p className="program-notice">
                <strong>{t('curriculum.noteTitle')}</strong>{' '}
                {t('curriculum.note')}
            </p>
            <Roadmap stages={curriculum} />
            <ProgramLink to="/technologies">{t('curriculum.tools')}</ProgramLink>
        </ProgramPage>
    );
}
