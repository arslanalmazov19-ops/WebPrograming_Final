import { Braces, ClipboardCheck, Code, GitPullRequest, Layers, Workflow } from 'lucide-react';

/** @type {import('./contentTypes').ContentImage | null} */
// Source: the college's official social media account.
export const aboutPhoto = {
    src: '/images/about/students-classroom.webp',
    alt: {
        ru: 'Студенты колледжа работают за ноутбуками в аудитории',
        en: 'College students working on laptops in a classroom'
    },
    width: 1132,
    height: 744
};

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
