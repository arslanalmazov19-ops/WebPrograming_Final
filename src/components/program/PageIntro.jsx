import {
    ArrowRight, ArrowUpRight, Braces, BriefcaseBusiness, Check, CodeXml, Database, FileText,
    FolderCode, GitBranch, Images, Mail, MapPin, Newspaper, Server, Terminal, UserRound
} from 'lucide-react';
import { pagePhotos } from '../../data/pagePhotos';

const motifs = {
    about: [FileText, CodeXml, Check],
    technologies: [CodeXml, Server, Database, GitBranch],
    teachers: [UserRound, UserRound],
    career: [GitBranch, BriefcaseBusiness, ArrowUpRight],
    projects: [Images, FolderCode],
    news: [Newspaper],
    contacts: [MapPin, Mail],
    interactive: [Terminal, Braces]
};

function IntroArtwork({ variant }) {
    if (variant === 'curriculum') {
        return (
            <div className="intro-art intro-steps" aria-hidden="true">
                <span>01</span><ArrowRight size={18} /><span>02</span><ArrowRight size={18} /><span>03</span>
            </div>
        );
    }

    const icons = motifs[variant];
    return icons ? (
        <div className="intro-art" aria-hidden="true">
            {icons.map((Icon, index) => (
                <span className="intro-art-tile" key={index}><Icon size={36} strokeWidth={1.5} /></span>
            ))}
        </div>
    ) : null;
}

export default function PageIntro({ title, description, variant = 'article' }) {
    const photo = pagePhotos[variant];
    return (
        <header className={'program-intro program-intro-' + variant + (photo ? ' program-intro-photo' : '')}>
            {photo ? <img className="intro-photo" src={photo} alt="" fetchPriority="high" /> : null}
            <div className="intro-copy">
                <h1>{title}</h1>
                <p>{description}</p>
            </div>
            <IntroArtwork variant={variant} />
        </header>
    );
}
