import ProgramPage, { ProgramLink, ProgramSection } from '../components/program/ProgramPage';
import TopicList from '../components/program/TopicList';
import { technologyGroups } from '../data/technologies';

export default function Technologies() {
    return (
        <ProgramPage variant="technologies"
            title="Технологии"
            description="Примеры языков и инструментов для разных задач разработки: от интерфейсов и серверов до работы с данными и тестирования."
        >
            {technologyGroups.map(({ id, title, items }) => (
                <ProgramSection key={id} id={id} title={title}>
                    <TopicList items={items} productNames />
                </ProgramSection>
            ))}
            <ProgramLink to="/curriculum">Открыть дорожную карту</ProgramLink>
        </ProgramPage>
    );
}
