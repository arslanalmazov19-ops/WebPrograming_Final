import { useTranslation } from 'react-i18next';
import { Award, Building2, Camera, FolderCode, Handshake, Image, Newspaper, UserRound, UsersRound } from 'lucide-react';
import '../../styles/placeholders.css';

const contentKinds = {
    teacher: { Icon: UserRound, label: 'content.teacherImage', fields: ['name', 'subjects', 'bio'] },
    student: { Icon: UsersRound, label: 'content.studentImage', fields: ['name', 'bio'] },
    project: { Icon: FolderCode, label: 'content.projectImage', fields: ['title', 'author', 'description'] },
    achievement: { Icon: Award, label: 'content.achievementImage', fields: ['title', 'description'] },
    news: { Icon: Newspaper, label: 'content.newsImage', fields: ['headline', 'date', 'teaser'] },
    partner: { Icon: Handshake, label: 'content.photos.logo', fields: ['company', 'collaboration'] },
    college: { Icon: Building2 },
    'student-life': { Icon: UsersRound },
    program: { Icon: Camera }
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
    const { t } = useTranslation();
    const { label, fields } = contentKinds[kind];
    return (
        <div className={'content-placeholder content-placeholder-' + kind}>
            <PlaceholderArtwork kind={kind} />
            <div className="content-placeholder-copy">
                <p className="content-placeholder-label">{t(label)}</p>
                <ul className="content-placeholder-fields" role="list">
                    {fields.map(field => <li key={field}>{t('content.fields.' + field)}</li>)}
                </ul>
                <p>{message}</p>
            </div>
        </div>
    );
}
