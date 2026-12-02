import { useTranslation } from 'react-i18next';
import { ProgramSection } from '../components/program/ProgramPage';
import EditorialPage from '../components/content/EditorialPage';
import FeedbackForm from '../components/content/FeedbackForm';
import { CollegeMap, ContactDetails, FaqAccordion } from '../components/content/ContactSections';
import { contacts, questions } from '../data/contacts';

export default function Contacts() {
    const { t } = useTranslation();
    return (
        <EditorialPage variant="contacts" title={t('nav.contacts')} description={t('contacts.description')}>
            <div className="contact-layout editorial-reveal">
                <div>
                    <ProgramSection id="contact-details" title={t('common.contactCollege')}>
                        <ContactDetails contacts={contacts} />
                    </ProgramSection>
                    <ProgramSection id="contact-map" title={t('contacts.addressMap')}>
                        <CollegeMap mapUrl={contacts.mapUrl} mapEmbedUrl={contacts.mapEmbedUrl} />
                    </ProgramSection>
                </div>
                <ProgramSection id="contact-form" title={t('contacts.write')}>
                    <FeedbackForm email={contacts.email} />
                </ProgramSection>
            </div>
            <div className="editorial-reveal">
                <ProgramSection id="contact-faq" title={t('contacts.faq')}>
                    <FaqAccordion questions={questions} />
                </ProgramSection>
            </div>
        </EditorialPage>
    );
}
