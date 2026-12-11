export const projectCategories = [
    { id: 'web', label: 'categories.web' },
    { id: 'mobile', label: 'categories.mobile' },
    { id: 'data', label: 'categories.data' },
    { id: 'other', label: 'categories.other' }
];

const enactusTeam = { ru: 'Команда Enactus E|C', en: 'Enactus E|C team' };

// Enactus projects: from the Enactus E|C final report for the Enactus Kyrgyzstan pre-competition (2025).
// Hackathon projects: from the college's Student Day 2026 presentation (slide 11).
/** @type {import('./contentTypes').ProjectEntry[]} */
export const projects = [
    {
        id: 'volunteer-link',
        category: 'web',
        author: enactusTeam,
        title: 'Volunteer Link',
        summary: {
            ru: 'Цифровая платформа (веб-сервис и мобильное приложение), которая объединяет волонтёров и организации: поиск проектов по направлениям, профиль волонтёра, оповещения и встроенный чат. Проект на стадии MVP.',
            en: 'A digital platform (web service and mobile app) that connects volunteers and organizations: project search by area, volunteer profiles, notifications and built-in chat. The project is at the MVP stage.'
        }
    },
    {
        id: 'easygo',
        category: 'mobile',
        author: enactusTeam,
        title: 'EasyGo!',
        summary: {
            ru: 'Городской сервис совместных поездок по Бишкеку: соединяет водителей и пассажиров с одинаковым маршрутом, чтобы уменьшить пробки и удешевить поездки. Готов визуальный прототип приложения.',
            en: 'A city ride-sharing service for Bishkek that matches drivers and passengers on the same route to reduce traffic and make trips cheaper. A visual prototype of the app is ready.'
        }
    },
    {
        id: 'ecobrew',
        category: 'other',
        author: enactusTeam,
        title: 'EcoBrew',
        summary: {
            ru: 'Социальный эко-проект: перерабатывает органические отходы кофеен — кофейный жмых и яичную скорлупу — в натуральное удобрение, чтобы меньше отходов попадало на городскую свалку.',
            en: 'A social eco project that turns organic waste from coffee shops — coffee grounds and eggshells — into natural fertilizer, so less waste ends up at the city landfill.'
        }
    },
    {
        id: 'wyn',
        category: 'other',
        author: { ru: 'Команда колледжа', en: 'College team' },
        title: 'WYN (World Youth Network)',
        summary: {
            ru: 'Проект команды колледжа, прошедший отбор в финал Alatoo Hub Battle 2026.',
            en: 'A college team project that was selected for the Alatoo Hub Battle 2026 final.'
        }
    },
    {
        id: 'ai-agro',
        category: 'other',
        author: { ru: 'Команда колледжа', en: 'College team' },
        title: 'AI AGRO',
        summary: {
            ru: 'Проект команды колледжа, прошедший отбор в финал Alatoo Hub Battle 2026.',
            en: 'A college team project that was selected for the Alatoo Hub Battle 2026 final.'
        }
    }
];
