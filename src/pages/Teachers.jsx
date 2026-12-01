import { useTranslation } from 'react-i18next';
import { ProgramSection } from '../components/program/ProgramPage';
import EditorialPage from '../components/content/EditorialPage';
import { ProfileGrid } from '../components/content/ContentLists';
import { teachers } from '../data/teachers';

export default function Teachers() {
    const { t } = useTranslation();
    return (
        <EditorialPage variant="teachers" title={t('nav.teachers')} description={t('teachers.description')}>
            <div className="editorial-reveal">
                <ProgramSection id="teacher-team" title={t('teachers.team')}>
                    <ProfileGrid profiles={teachers} kind="teacher" emptyMessage={t('content.emptyTeachers')} />
                </ProgramSection>
            </div>
        </EditorialPage>
    );
}
