export const newsCategories = [
    { id: 'announcements', label: 'categories.announcements' },
    { id: 'events', label: 'categories.events' },
    { id: 'education', label: 'nav.study' }
];

/** @type {import('./contentTypes').NewsEntry[]} */
export const news = [
    // Sources: https://college.edu.kg/news/icpc-2026 and the college's Student Day 2026 presentation (slides 5–8).
    {
        id: 'icpc-2026',
        category: 'events',
        date: '2026-11-04',
        title: {
            ru: 'Студенты E|C вышли в финал ICPC NERC',
            en: 'E|C Students Advance to the ICPC NERC Final'
        },
        summary: {
            ru: 'Команда EC_CompetitivePromptEngineers заняла 12 место из 50 на ICPC Kyrgyzstan 2026 и впервые в истории колледжа прошла в финал Северной Евразии.',
            en: 'Team EC_CompetitivePromptEngineers placed 12th of 50 at ICPC Kyrgyzstan 2026 and became the first college team to advance to the Northern Eurasia final.'
        },
        paragraphs: {
            ru: [
                'Студенты направления Software Engineering выступили на ICPC Kyrgyzstan Regional Contest 2026, который прошёл 31 октября – 1 ноября 2026 года.',
                'Команда EC_CompetitivePromptEngineers в составе Айтмырзы Дастанбекова, Данияра Абдылдабекова и Артура Камбарова решила четыре задачи и заняла 12 место среди 50 команд, соревнуясь со студентами ведущих университетов страны. Участникам команды 16–18 лет.',
                'Участники команды стали бронзовыми призёрами олимпиады. Их результат дал право участвовать в следующем этапе ICPC — финале Северной Евразии (NERC), одна из площадок которого находится в Алматы. Студенты колледжа впервые вышли за пределы национального этапа.',
                'На старт вышли 50 команд из 14 учебных заведений. Колледж выставил три команды: EC_CompetitivePromptEngineers (12 место), EC_youngEngineers (38 место) и EC_Larpery (39 место). Вместе они решили шесть задач, а колледж занял 2-е место среди пяти колледжей и технических школ.',
                'Колледж поздравляет команду и благодарит преподавателей и менторов направления Software Engineering за поддержку.'
            ],
            en: [
                'Software Engineering students competed in the ICPC Kyrgyzstan Regional Contest 2026, held from October 31 to November 1, 2026.',
                'Team EC_CompetitivePromptEngineers, made up of Aitmyrza Dastanbekov, Daniiar Abdyldabekov, and Artur Kambarov, solved four problems and placed 12th out of 50 teams, competing against students from the country’s leading universities. The team members are 16 to 18 years old.',
                'The team members became bronze medalists. Their result qualified them for the next stage of ICPC, the Northern Eurasia final (NERC), with one of its venues in Almaty. This is the first time the college’s students have advanced beyond the national stage.',
                'Fifty teams from 14 institutions took part. The college entered three teams: EC_CompetitivePromptEngineers (12th place), EC_youngEngineers (38th), and EC_Larpery (39th). Together they solved six problems, and the college placed second among five colleges and technical schools.',
                'The college congratulates the team and thanks the Software Engineering teachers and mentors for their support.'
            ]
        },
        image: {
            src: '/images/news/icpc-2026-team.webp',
            alt: {
                ru: 'Команда EC_CompetitivePromptEngineers с дипломами на сцене ICPC Kyrgyzstan 2026 рядом с ведущим церемонии',
                en: 'Team EC_CompetitivePromptEngineers holding certificates on stage at ICPC Kyrgyzstan 2026 beside the ceremony host'
            },
            width: 1200,
            height: 1245
        }
    }
];
