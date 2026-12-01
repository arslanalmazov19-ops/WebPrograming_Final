import { ProgramSection } from '../components/program/ProgramPage';
import EditorialPage from '../components/content/EditorialPage';
import FeedbackForm from '../components/content/FeedbackForm';
import { CollegeMap, ContactDetails, FaqAccordion } from '../components/content/ContactSections';
import { contacts, questions } from '../data/contacts';

export default function Contacts() {
    return (
        <EditorialPage variant="contacts" title="Контакты" description="Свяжись с колледжем, чтобы задать вопрос о направлении или поступлении.">
            <div className="contact-layout editorial-reveal">
                <div>
                    <ProgramSection id="contact-details" title="Связаться с колледжем">
                        <ContactDetails contacts={contacts} />
                    </ProgramSection>
                    <ProgramSection id="contact-map" title="Адрес и карта">
                        <CollegeMap mapUrl={contacts.mapUrl} mapEmbedUrl={contacts.mapEmbedUrl} />
                    </ProgramSection>
                </div>
                <ProgramSection id="contact-form" title="Написать письмо">
                    <FeedbackForm email={contacts.email} />
                </ProgramSection>
            </div>
            <div className="editorial-reveal">
                <ProgramSection id="contact-faq" title="Частые вопросы">
                    <FaqAccordion questions={questions} />
                </ProgramSection>
            </div>
        </EditorialPage>
    );
}
