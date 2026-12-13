import { useTranslation } from 'react-i18next';
import { ProgramSection } from '../components/program/ProgramPage';
import EditorialPage from '../components/content/EditorialPage';
import CategoryEntries from '../components/content/CategoryEntries';
import { EntryList, ProfileGrid } from '../components/content/ContentLists';
import { achievements } from '../data/achievements';
import { projects, projectCategories } from '../data/projects';
import { students } from '../data/students';

export default function Projects() {
    const { t } = useTranslation();
    return (
        <EditorialPage variant="projects" title={t('projects.title')} description={t('projects.description')}>
            <div className="editorial-reveal">
                <ProgramSection id="project-gallery" title={t('projects.gallery')}>
                    <CategoryEntries entries={projects} kind="project" categories={projectCategories} allLabel={t('projects.all')} emptyMessage={t('content.emptyProjects')} />
                </ProgramSection>
            </div>
            <div className="editorial-reveal">
                <ProgramSection id="project-achievements" title={t('projects.achievements')} focusableHeading>
                    <EntryList entries={achievements} kind="achievement" emptyMessage={t('content.emptyAchievements')} layout="feed" anchorPrefix="achievement-" />
                </ProgramSection>
            </div>
            <div className="editorial-reveal">
                <ProgramSection id="project-students" title={t('projects.students')}>
                    <ProfileGrid profiles={students} kind="student" emptyMessage={t('content.emptyStudents')} />
                </ProgramSection>
            </div>
        </EditorialPage>
    );
}
