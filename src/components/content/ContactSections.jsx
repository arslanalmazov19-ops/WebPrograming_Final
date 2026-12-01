import { Mail, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ContactDetails({ contacts }) {
    return (
        <div className="contact-details">
            <address>
                <a href={'mailto:' + contacts.email}><Mail size={21} aria-hidden="true" />{contacts.email}</a>
                <a href={'tel:' + contacts.phone.value}><Phone size={21} aria-hidden="true" />{contacts.phone.label}</a>
                <p><MapPin size={21} aria-hidden="true" />{contacts.address}</p>
            </address>
            <a className="editorial-link" href={contacts.sourceUrl}>Официальная страница контактов</a>
        </div>
    );
}

export function CollegeMap({ mapUrl, mapEmbedUrl }) {
    return (
        <div className="college-map">
            <a className="editorial-link" href={mapUrl}>Открыть адрес в Google Maps</a>
            {mapEmbedUrl ? (
                <iframe
                    src={mapEmbedUrl}
                    title="Карта Engineering College, Бишкек, ул. Сухэ-Батора, 23"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    width={540}
                    height={320}
                />
            ) : (
                <div className="college-map-preview">
                    <MapPin size={34} strokeWidth={1.6} aria-hidden="true" />
                    <p>Engineering College</p>
                </div>
            )}
        </div>
    );
}

export function FaqAccordion({ questions }) {
    return (
        <div className="contact-faq">
            {questions.map(({ id, question, answer, to, link }) => (
                <details key={id} name="contact-faq">
                    <summary>{question}</summary>
                    <div className="faq-answer">
                        <p>{answer}</p>
                        {to ? <Link className="editorial-link" to={to}>{link}</Link> : null}
                    </div>
                </details>
            ))}
        </div>
    );
}
