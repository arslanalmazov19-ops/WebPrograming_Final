export const newsCategories = [
    { id: 'announcements', label: 'categories.announcements' },
    { id: 'events', label: 'categories.events' },
    { id: 'education', label: 'nav.study' }
];

/** @type {import('./contentTypes').NewsEntry[]} */
export const news = [
    // Source: the college's Instagram announcement of 2026-12-07 (instagram.com/p/DgpPWwctTAM).
    {
        id: 'ai-open-lecture-2026',
        category: 'announcements',
        date: '2026-12-08',
        title: {
            ru: 'Открытая лекция по искусственному интеллекту',
            en: 'Open Lecture on Artificial Intelligence'
        },
        summary: {
            ru: 'Колледж пригласил студентов и преподавателей на открытую лекцию Зухры Акылбек кызы о том, как с помощью ИИ и вайбкодинга превращать идеи в работающие продукты.',
            en: 'The college invited students and teachers to an open lecture by Zukhra Akylbek kyzy on turning ideas into working products with AI and vibe coding.'
        },
        paragraphs: {
            ru: [
                'Открытая лекция по искусственному интеллекту была назначена на 8 декабря 2026 года, 12:00, аудитория 403 Инженерного колледжа. На неё пригласили всех студентов и преподавателей.',
                'Лектор: Зухра Акылбек кызы, AI Product Engineer, AI-консультант и ментор по созданию цифровых продуктов на базе ИИ. У неё более трёх лет опыта в продуктовой разработке, она обучила более 200 студентов работе с AI-инструментами и победила более чем в восьми хакатонах.',
                'Тема лекции: как с помощью ИИ и вайбкодинга быстро превращать идеи в работающие продукты, даже без большого опыта в программировании.'
            ],
            en: [
                'An open lecture on artificial intelligence was scheduled for December 8, 2026, at 12:00 in room 403 of the Engineering College. All students and teachers were invited.',
                'The speaker is Zukhra Akylbek kyzy, an AI Product Engineer, AI consultant and mentor in building AI-based digital products. She has more than three years of product development experience, has taught more than 200 students to use AI tools, and has won more than eight hackathons.',
                'The topic: how to quickly turn ideas into working products with AI and vibe coding, even without much programming experience.'
            ]
        },
        image: {
            src: '/images/news/ai-open-lecture-2026.webp',
            alt: {
                ru: 'Афиша открытой лекции «Как превращать идеи в продукты с помощью ИИ»: спикер Зухра Акылбек кызы, 8 декабря, 12:00, аудитория 403',
                en: 'Poster for the open lecture “How to Turn Ideas into Products with AI”: speaker Zukhra Akylbek kyzy, December 8, 12:00, room 403'
            },
            width: 1000,
            height: 1250,
            position: 'center 52%'
        }
    },
    // Source: the college's Instagram post of 2026-11-26 (instagram.com/reel/DgMyGcqOR9y).
    {
        id: 'malaysia-education-fair-2026',
        category: 'events',
        date: '2026-11-25',
        title: {
            ru: 'Выставка «Образование в Малайзии» в колледже',
            en: '“Education in Malaysia” Fair at the College'
        },
        summary: {
            ru: 'Студенты встретились с SECOM и представителями восьми университетов Малайзии из рейтинга QS World University Rankings 2027.',
            en: 'Students met SECOM and representatives of eight Malaysian universities from the QS World University Rankings 2027.'
        },
        paragraphs: {
            ru: [
                '25 ноября 2026 года в Инженерном колледже прошла выставка «Образование в Малайзии». На встрече выступили SECOM и представители университетов Малайзии из рейтинга QS World University Rankings 2027.',
                'Университеты-участники: Monash University Malaysia, University of Nottingham Malaysia, Universiti Teknologi PETRONAS, Taylor’s University, Swinburne University of Technology Sarawak, Sunway University, INTI International University и Le Cordon Bleu Malaysia.'
            ],
            en: [
                'On November 25, 2026, the Engineering College hosted the “Education in Malaysia” fair. SECOM and representatives of Malaysian universities from the QS World University Rankings 2027 met with students.',
                'Participating universities: Monash University Malaysia, University of Nottingham Malaysia, Universiti Teknologi PETRONAS, Taylor’s University, Swinburne University of Technology Sarawak, Sunway University, INTI International University and Le Cordon Bleu Malaysia.'
            ]
        }
    },
    // Sources: the college's Student Day 2026 presentation (slides 1 and 4) and the event photo album (17.11.2026).
    // The KIT Forum result from slide 4 is left out: it is not a Software Engineering achievement.
    {
        id: 'student-day-2026',
        category: 'events',
        date: '2026-11-17',
        title: {
            ru: 'День студента 2026 в Инженерном колледже',
            en: 'Student Day 2026 at the Engineering College'
        },
        summary: {
            ru: 'Колледж отметил День студента: новые студенты официально вступили в ряды студентов колледжа, а на празднике подвели итоги года.',
            en: 'The college celebrated Student Day: new students officially joined the college community, and the year’s results were presented.'
        },
        paragraphs: {
            ru: [
                '17 ноября 2026 года Инженерный колледж Лайт Академия отметил День студента.',
                'Главным событием праздника стало официальное вступление новых студентов в ряды студентов колледжа.',
                'На празднике подвели итоги года. Среди достижений студентов — 12 место из 50 команд на ICPC Kyrgyzstan 2026 и выход в финал NERC, 20 000 сомов призовых у двух команд колледжа на хакатоне ТехноФеста и полный грант на инкубатор nFactorial в Алматы.',
                'Подробнее о каждом достижении — на странице проектов и достижений.'
            ],
            en: [
                'On November 17, 2026, Light Academy Engineering College celebrated Student Day.',
                'The main event of the celebration was the official welcome of new students into the college community.',
                'The year’s results were also presented. Student achievements include 12th place out of 50 teams at ICPC Kyrgyzstan 2026 and a place in the NERC final, 20,000 som in prizes for two college teams at the TechnoFest hackathon, and a full grant to the nFactorial incubator in Almaty.',
                'More about each achievement is on the projects and achievements page.'
            ]
        },
        image: {
            src: '/images/news/student-day-2026.webp',
            alt: {
                ru: 'Студенты колледжа на сцене Дня студента 2026 под надписью «Поздравляем! С официальным вступлением в ряды студентов Инженерного колледжа Лайт Академия»',
                en: 'College students on stage at Student Day 2026 under a screen reading “Congratulations on officially joining the students of Light Academy Engineering College”'
            },
            width: 1400,
            height: 966
        }
    },
    // Source: the college's Instagram post of 2026-11-12 (instagram.com/reel/Dfqn-gRIey6).
    {
        id: 'math-olympiad-2026',
        category: 'announcements',
        date: '2026-11-12',
        title: {
            ru: 'Республиканская олимпиада по математике',
            en: 'National Mathematics Olympiad'
        },
        summary: {
            ru: 'Колледж открыл регистрацию на Республиканскую олимпиаду по математике: первый тур проходит онлайн, финал — в Инженерном колледже.',
            en: 'The college opened registration for the National Mathematics Olympiad: the first round is online, and the final takes place at the Engineering College.'
        },
        paragraphs: {
            ru: [
                'Инженерный колледж пригласил участников со всего Кыргызстана на Республиканскую олимпиаду по математике.',
                'Олимпиада проходит в два тура: первый — онлайн, из дома, а финал — в Инженерном колледже. Регистрация была открыта до 25 ноября 2026 года. Призы — ноутбук, смартфон или наушники.'
            ],
            en: [
                'The Engineering College invited participants from all over Kyrgyzstan to the National Mathematics Olympiad.',
                'The olympiad has two rounds: the first is online, from home, and the final is held at the Engineering College. Registration was open until November 25, 2026. Prizes are a laptop, a smartphone or headphones.'
            ]
        }
    },
    // Sources: the college's Instagram post of 2026-11-11 (instagram.com/reel/DfmNi02uFrR)
    // and the Student Day 2026 presentation (slide 12, photo). Results of the hackathon were not published.
    {
        id: 'zharatman-hackathon-2026',
        category: 'events',
        date: '2026-11-11',
        title: {
            ru: 'Студенты колледжа на хакатоне «Жаратман 20.26»',
            en: 'College Students at the Zharatman 20.26 Hackathon'
        },
        summary: {
            ru: 'Команды колледжа участвовали в хакатоне «Жаратман Hackathon 20.26», где идеи превращаются в IT-решения.',
            en: 'College teams took part in Zharatman Hackathon 20.26, where ideas turn into IT solutions.'
        },
        paragraphs: {
            ru: [
                'Студенты Инженерного колледжа приняли участие в хакатоне «Жаратман Hackathon 20.26».',
                'На хакатоне участники работают в командах, придумывают идеи и превращают их в реальные IT-решения, а затем защищают проекты перед жюри.',
                'Колледж гордится каждым участником. Хакатон вошёл в итоги года, которые колледж представил на Дне студента 2026.'
            ],
            en: [
                'Engineering College students took part in Zharatman Hackathon 20.26.',
                'At the hackathon, participants work in teams, come up with ideas, turn them into real IT solutions, and then present their projects to the jury.',
                'The college is proud of every participant. The hackathon was included in the year’s results that the college presented on Student Day 2026.'
            ]
        },
        image: {
            src: '/images/news/zharatman-2026.webp',
            alt: {
                ru: 'Студенты колледжа работают в команде за ноутбуками на хакатоне «Жаратман 20.26»',
                en: 'College students working as a team on laptops at the Zharatman 20.26 hackathon'
            },
            width: 759,
            height: 1386,
            position: 'center 42%'
        }
    },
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
            height: 1245,
            position: 'center 60%'
        }
    }
];
