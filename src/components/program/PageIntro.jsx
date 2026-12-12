import { pagePhotos } from '../../data/pagePhotos';
import InteractiveHeader from './InteractiveHeader';

export default function PageIntro({ title, description, variant = 'article', children }) {
    const photo = pagePhotos[variant];
    return (
        <header className={'program-intro program-intro-' + variant + (photo ? ' program-intro-photo' : '')}>
            {photo ? <img className="intro-photo" src={photo} alt="" fetchPriority="high" /> : null}
            <div className="intro-copy">
                <h1>{title}</h1>
                <p>{description}</p>
                {children}
            </div>
            <InteractiveHeader variant={variant} />
        </header>
    );
}
