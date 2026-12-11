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

// How internships work, from the official college site: https://college.edu.kg/student-life/internships
// The dated vacancies on that page are not copied: their deadlines have passed.
/** @type {import('./contentTypes').OpportunityEntry[]} */
export const internships = [
    {
        id: 'internships-format',
        title: {
            ru: 'Стажировки в компаниях-партнёрах',
            en: 'Internships at partner companies'
        },
        summary: {
            ru: 'Со 2-го курса, в офисе или в гибридном формате, на 1–3 месяца. Студент решает реальные задачи компании, у него есть ментор от компании, а после стажировки — рекомендация в резюме.',
            en: 'From the 2nd year, in the office or in a hybrid format, for 1–3 months. Students work on real company tasks with a company mentor and get a recommendation for their résumé.'
        },
        url: 'https://college.edu.kg/student-life/internships'
    },
    {
        id: 'internships-preparation',
        title: { ru: '1. Подготовка', en: '1. Preparation' },
        summary: {
            ru: 'Карьерный центр колледжа помогает с резюме, портфолио и подготовкой к собеседованию.',
            en: 'The college career center helps with the résumé, portfolio and interview preparation.'
        }
    },
    {
        id: 'internships-work',
        title: { ru: '2. Стажировка', en: '2. Internship' },
        summary: {
            ru: 'Студент работает в команде компании-партнёра над реальными задачами под руководством ментора.',
            en: 'The student works in a partner company team on real tasks under the guidance of a mentor.'
        }
    },
    {
        id: 'internships-offer',
        title: { ru: '3. Оффер', en: '3. Job offer' },
        summary: {
            ru: 'Лучшие стажёры получают предложение о работе ещё до выпуска.',
            en: 'The best interns receive a job offer before graduation.'
        }
    }
];
