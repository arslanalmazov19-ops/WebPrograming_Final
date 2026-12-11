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

/** @type {import('./contentTypes').OpportunityEntry[]} */
export const partners = [];

/** @type {import('./contentTypes').OpportunityEntry[]} */
export const internships = [];
