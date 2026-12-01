import ProgramPage, { ProgramLink } from '../components/program/ProgramPage';

export default function NotFound() {
    return (
        <ProgramPage variant="not-found" title="404" description="Страница не найдена.">
            <ProgramLink to="/">Вернуться на главную</ProgramLink>
        </ProgramPage>
    );
}
