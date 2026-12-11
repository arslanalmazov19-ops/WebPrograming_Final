// Roles listed in the program brochure "Программная инженерия" (Engineering College).
export const careerRoles = ['programmer', 'frontend', 'backend', 'mobile', 'fullstack', 'devops', 'qa'].map(role => ({
    title: `career.${role}.title`,
    description: `career.${role}.description`,
    skills: `career.${role}.skills`
}));

export const careerSkills = [
    'career.read',
    'career.review',
    'career.test',
    'career.portfolio'
];

// Partner companies listed on the official college site: https://college.edu.kg/affiliations
// They are partners of the whole Engineering College, not only of the SE program.
const partner = (id, title) => ({
    id,
    title,
    summary: {
        ru: 'Компания-партнёр Инженерного колледжа',
        en: 'Partner company of the Engineering College'
    }
});

/** @type {import('./contentTypes').OpportunityEntry[]} */
export const partners = [
    partner('epam', 'EPAM'),
    partner('krjc', 'KRJC'),
    partner('htp', 'HTP'),
    partner('beeline', 'Beeline'),
    partner('bakai', 'Bakai'),
    partner('demir-bank', 'Demir Bank'),
    partner('kyrgyz-chocolate', { ru: 'Кыргыз Шоколад', en: 'Kyrgyz Chocolate' }),
    partner('aprd', 'APRD'),
    partner('strategist', 'Strategist'),
    partner('cayu', 'CAYU'),
    partner('ktrk', 'KTRK')
];

/** @type {import('./contentTypes').OpportunityEntry[]} */
export const internships = [];
