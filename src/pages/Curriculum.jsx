import ProgramPage, { ProgramLink } from '../components/program/ProgramPage';
import Roadmap from '../components/program/Roadmap';
import { curriculum } from '../data/curriculum';

export default function Curriculum() {
    return (
        <ProgramPage variant="curriculum"
            title="Учебный план"
            description="Дорожная карта от первых программ до командного проекта. Выбери курс, чтобы посмотреть примеры задач."
        >
            <p className="program-notice">
                <strong>Иллюстративная дорожная карта.</strong>{' '}
                Этапы показывают возможный порядок развития навыков. Официальный учебный план на сайте пока не опубликован.
            </p>
            <Roadmap stages={curriculum} />
            <ProgramLink to="/technologies">Посмотреть языки и инструменты</ProgramLink>
        </ProgramPage>
    );
}
