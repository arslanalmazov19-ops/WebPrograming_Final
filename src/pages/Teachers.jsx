import { ProgramSection } from '../components/program/ProgramPage';
import EditorialPage from '../components/content/EditorialPage';
import { ProfileGrid } from '../components/content/ContentLists';
import { teachers } from '../data/teachers';

export default function Teachers() {
    return (
        <EditorialPage variant="teachers" title="Преподаватели" description="Команда направления Software Engineering.">
            <div className="editorial-reveal">
                <ProgramSection id="teacher-team" title="Преподавательский состав">
                    <ProfileGrid profiles={teachers} kind="teacher" emptyMessage="Профили преподавателей пока не опубликованы." />
                </ProgramSection>
            </div>
        </EditorialPage>
    );
}
