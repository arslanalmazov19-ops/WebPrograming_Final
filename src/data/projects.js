export const projectCategories = [
    { id: 'web', label: 'categories.web' },
    { id: 'mobile', label: 'categories.mobile' },
    { id: 'data', label: 'categories.data' },
    { id: 'other', label: 'categories.other' }
];

const enactusTeam = { ru: 'Команда Enactus E|C', en: 'Enactus E|C team' };

// Enactus projects: from the Enactus E|C final report for the Enactus Kyrgyzstan pre-competition (2025),
// the EasyGO! page on Google Play and the EcoBrew pitch deck (cover slide and results slide).
// Hackathon projects: from the college's Student Day 2026 presentation (slide 11).
/** @type {import('./contentTypes').ProjectEntry[]} */
export const projects = [
    {
        id: 'easygo',
        category: 'mobile',
        author: enactusTeam,
        title: 'EasyGO!',
        summary: {
            ru: 'Мобильное приложение для совместных поездок по Бишкеку. Водители создают поездку с маршрутом, датой и временем, а пассажиры находят попутчиков по своему маршруту. Приложение опубликовано в Google Play.',
            en: 'A mobile carpooling app for Bishkek. Drivers create a trip with a route, date and time, and passengers find travel companions going their way. The app is published on Google Play.'
        },
        url: 'https://play.google.com/store/apps/details?id=com.easygo.mobile',
        image: {
            src: '/images/projects/easygo.webp',
            alt: {
                ru: 'Экран приложения EasyGO! с надписью «Твоя поездка рядом. Попутчики и поездки по Бишкеку»',
                en: 'EasyGO! app screen reading “Your ride is nearby. Travel companions and trips around Bishkek”'
            },
            width: 563,
            height: 1000
        }
    },
    {
        id: 'ecobrew',
        category: 'other',
        author: enactusTeam,
        title: 'EcoBrew',
        summary: {
            ru: 'Социальный эко-проект: перерабатывает органические отходы кофеен — кофейный жмых и яичную скорлупу — в натуральное удобрение, чтобы меньше отходов попадало на городскую свалку. Команда уже продала 350 упаковок удобрения.',
            en: 'A social eco project that turns organic waste from coffee shops — coffee grounds and eggshells — into natural fertilizer, so less waste ends up at the city landfill. The team has already sold 350 packs of fertilizer.'
        },
        image: {
            src: '/images/projects/ecobrew.webp',
            alt: {
                ru: 'Логотип EcoBrew и слоган «Превращаем органический мусор в экологическое удобрение»',
                en: 'EcoBrew logo with the slogan “We turn organic waste into eco-friendly fertilizer”'
            },
            width: 1440,
            height: 810
        }
    },
    {
        id: 'keepo',
        category: 'mobile',
        author: enactusTeam,
        title: 'KEEPO',
        summary: {
            ru: 'Социально-технологический проект для безопасности детей и девушек: GPS-мониторинг и мобильное приложение. KEEPO Kids — компактный GPS-трекер для детей, в том числе с РАС: родители видят, где ребёнок, в реальном времени. KEEPO SOS — быстрый сигнал SOS с отправкой геолокации близким. Слоган: «Stay Safe. Stay Connected.»',
            en: 'A social tech project for the safety of children and young women, built on GPS monitoring and a mobile app. KEEPO Kids is a compact GPS tracker for children, including children with autism: parents see where the child is in real time. KEEPO SOS sends a quick SOS signal with the location to close ones. Slogan: “Stay Safe. Stay Connected.”'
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
