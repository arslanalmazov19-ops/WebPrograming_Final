import { Award, FolderCode, Image, Newspaper, UserRound, UsersRound } from 'lucide-react';
import '../../styles/placeholders.css';

const contentKinds = {
    teacher: { Icon: UserRound, label: 'Фото преподавателей' },
    student: { Icon: UsersRound, label: 'Фото студентов' },
    project: { Icon: FolderCode, label: 'Изображение проекта' },
    achievement: { Icon: Award, label: 'Фото достижения' },
    news: { Icon: Newspaper, label: 'Обложка новости' }
};

export function PlaceholderArtwork({ kind, className = '' }) {
    const { Icon } = contentKinds[kind] ?? { Icon: Image };
    return (
        <div className={'media-placeholder-art media-placeholder-' + kind + ' ' + className} aria-hidden="true">
            <Icon size={38} strokeWidth={1.5} />
        </div>
    );
}

export default function ContentPlaceholder({ kind, message }) {
    const { label } = contentKinds[kind];
    return (
        <div className={'content-placeholder content-placeholder-' + kind}>
            <PlaceholderArtwork kind={kind} />
            <div className="content-placeholder-copy">
                <p className="content-placeholder-label">{label}</p>
                <p>{message}</p>
            </div>
        </div>
    );
}
