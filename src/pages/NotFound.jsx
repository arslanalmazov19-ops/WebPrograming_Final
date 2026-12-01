import { useTranslation } from 'react-i18next';
import ProgramPage, { ProgramLink } from '../components/program/ProgramPage';

export default function NotFound() {
    const { t } = useTranslation();
    return (
        <ProgramPage variant="not-found" title="404" description={t('notFound.description')}>
            <ProgramLink to="/">{t('notFound.home')}</ProgramLink>
        </ProgramPage>
    );
}
