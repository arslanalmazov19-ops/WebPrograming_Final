import ProgramPage from '../program/ProgramPage';
import '../../styles/editorial.css';

export default function EditorialPage({ title, description, variant, children }) {
    return (
        <div className="editorial-page">
            <ProgramPage title={title} description={description} variant={variant}>{children}</ProgramPage>
        </div>
    );
}
