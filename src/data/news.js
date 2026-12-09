export const newsCategories = [
    { id: 'announcements', label: 'categories.announcements' },
    { id: 'events', label: 'categories.events' },
    { id: 'education', label: 'nav.study' }
];

/** @type {import('./contentTypes').NewsEntry[]} */
export const news = [
    // Source: https://college.edu.kg/news/icpc-2026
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
                'Колледж выставил на соревнование три команды. Результат EC_CompetitivePromptEngineers дал право участвовать в следующем этапе ICPC — финале Северной Евразии (NERC), одна из площадок которого находится в Алматы. Студенты колледжа впервые вышли за пределы национального этапа.',
                'Колледж поздравляет команду и благодарит преподавателей и менторов направления Software Engineering за поддержку.'
            ],
            en: [
                'Software Engineering students competed in the ICPC Kyrgyzstan Regional Contest 2026, held from October 31 to November 1, 2026.',
                'Team EC_CompetitivePromptEngineers, made up of Aitmyrza Dastanbekov, Daniiar Abdyldabekov, and Artur Kambarov, solved four problems and placed 12th out of 50 teams, competing against students from the country’s leading universities. The team members are 16 to 18 years old.',
                'The college entered three teams. The result of EC_CompetitivePromptEngineers qualified them for the next stage of ICPC, the Northern Eurasia final (NERC), with one of its venues in Almaty. This is the first time the college’s students have advanced beyond the national stage.',
                'The college congratulates the team and thanks the Software Engineering teachers and mentors for their support.'
            ]
        }
    }
];
