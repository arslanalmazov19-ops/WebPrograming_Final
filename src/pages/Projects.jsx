import { ProgramSection } from '../components/program/ProgramPage';
import EditorialPage from '../components/content/EditorialPage';
import CategoryEntries from '../components/content/CategoryEntries';
import { EntryList, ProfileGrid } from '../components/content/ContentLists';
import { achievements } from '../data/achievements';
import { projects, projectCategories } from '../data/projects';
import { students } from '../data/students';

export default function Projects() {
    return (
        <EditorialPage title="Проекты студентов" description="Студенческие работы, профили авторов и достижения направления.">
            <div className="editorial-reveal">
                <ProgramSection id="project-gallery" title="Галерея проектов">
                    <CategoryEntries entries={projects} categories={projectCategories} allLabel="Все проекты" emptyMessage="Проекты пока не опубликованы." />
                </ProgramSection>
            </div>
            <div className="editorial-reveal">
                <ProgramSection id="project-students" title="Студенты">
                    <ProfileGrid profiles={students} emptyMessage="Профили студентов пока не опубликованы." />
                </ProgramSection>
                <ProgramSection id="project-achievements" title="Достижения">
                    <EntryList entries={achievements} emptyMessage="Достижения пока не опубликованы." layout="rows" />
                </ProgramSection>
            </div>
        </EditorialPage>
    );
}
