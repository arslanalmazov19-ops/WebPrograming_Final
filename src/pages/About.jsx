import ProgramPage, { ProgramLink, ProgramSection } from '../components/program/ProgramPage';
import TopicList from '../components/program/TopicList';
import { aboutIntro, benefits, graduateSkills } from '../data/about';

export default function About() {
    return (
        <ProgramPage variant="about" title="О направлении" description={aboutIntro}>
            <ProgramSection id="program-benefits" title="Преимущества направления">
                <TopicList items={benefits} />
            </ProgramSection>
            <ProgramSection id="graduate-skills" title="Навыки выпускника">
                <p className="program-section-note">К этим навыкам стоит стремиться при освоении программной инженерии.</p>
                <TopicList items={graduateSkills} />
            </ProgramSection>
            <ProgramLink to="/curriculum">Открыть дорожную карту</ProgramLink>
        </ProgramPage>
    );
}
