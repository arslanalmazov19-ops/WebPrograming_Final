import { ProgramLink, ProgramSection } from '../components/program/ProgramPage';
import EditorialPage from '../components/content/EditorialPage';
import { EntryList } from '../components/content/ContentLists';
import { careerRoles, careerSkills, internships, partners } from '../data/career';

export default function Career() {
    return (
        <EditorialPage variant="career"
            title="Карьера"
            description="В разработке можно начать с интерфейсов, серверной логики или тестирования. Сравни задачи и навыки для этих ролей."
        >
            <div className="career-overview editorial-reveal">
                <ProgramSection id="career-roles" title="Профессии и перспективы">
                    <dl className="career-roles">
                        {careerRoles.map(({ title, description, skills }) => (
                            <div key={title}>
                                <dt>{title}</dt>
                                <dd>{description}</dd>
                                <dd className="career-role-skills"><strong>Что пригодится</strong> {skills}</dd>
                            </div>
                        ))}
                    </dl>
                </ProgramSection>
                <ProgramSection id="career-skills" title="Навыки для старта">
                    <ul className="career-checklist">
                        {careerSkills.map(skill => <li key={skill}>{skill}</li>)}
                    </ul>
                    <ProgramLink to="/technologies">Изучить технологии</ProgramLink>
                </ProgramSection>
            </div>
            <div className="editorial-reveal">
                <ProgramSection id="career-partners" title="Партнёры">
                    <EntryList entries={partners} emptyMessage="Сведения о партнёрах направления пока не опубликованы." />
                </ProgramSection>
                <ProgramSection id="career-internships" title="Стажировки">
                    <EntryList entries={internships} emptyMessage="Объявления о стажировках пока не опубликованы." layout="rows" />
                </ProgramSection>
            </div>
        </EditorialPage>
    );
}
