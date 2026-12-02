import { Braces, ClipboardCheck, Code, GitPullRequest, Layers, Workflow } from 'lucide-react';

/** @type {import('./contentTypes').ContentImage | null} */
export const aboutPhoto = null;

export const aboutIntro = 'about.intro';

export const benefits = [
    { title: 'about.topics.real.title', description: 'about.topics.real.description', Icon: Workflow },
    { title: 'about.topics.product.title', description: 'about.topics.product.description', Icon: Layers },
    { title: 'about.topics.quality.title', description: 'about.topics.quality.description', Icon: ClipboardCheck }
];

export const graduateSkills = [
    { title: 'about.topics.design.title', description: 'about.topics.design.description', Icon: Braces },
    { title: 'about.topics.code.title', description: 'about.topics.code.description', Icon: Code },
    { title: 'about.topics.team.title', description: 'about.topics.team.description', Icon: GitPullRequest }
];
