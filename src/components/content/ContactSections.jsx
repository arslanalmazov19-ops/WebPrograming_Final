import { useTranslation } from 'react-i18next';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';
import Link from '../SiteLink';

export function ContactDetails({ contacts }) {
    const { t } = useTranslation();
    return (
        <div className="contact-details">
            <address>
                <a href={'mailto:' + contacts.email}><Mail size={21} aria-hidden="true" />{contacts.email}</a>
                <a href={'tel:' + contacts.phone.value}><Phone size={21} aria-hidden="true" />{contacts.phone.label}</a>
                <p><MapPin size={21} aria-hidden="true" />{t(contacts.address)}</p>
            </address>
            <a className="editorial-link" href={contacts.sourceUrl}>
                {t('contacts.official')} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
        </div>
    );
}

export function CollegeMap({ mapUrl, mapEmbedUrl }) {
    const { t } = useTranslation();
    return (
        <div className="college-map">
            <a className="editorial-link" href={mapUrl}>
                {t('contacts.openMap')} <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            {mapEmbedUrl ? (
                <iframe
                    src={mapEmbedUrl}
                    title={t('contacts.mapLabel')}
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
    const { t } = useTranslation();
    return (
        <div className="contact-faq">
            {questions.map(({ id, question, answer, to, link }) => (
                <details key={id} name="contact-faq">
                    <summary>{t(question)}</summary>
                    <div className="faq-answer">
                        <p>{t(answer)}</p>
                        {to ? <Link className="editorial-link" to={to}>{t(link)}</Link> : null}
                    </div>
                </details>
            ))}
        </div>
    );
}
