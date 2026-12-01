import { Braces, Code, Database, FlaskConical, GitBranch, Layers, Server, Terminal } from 'lucide-react';

export const technologyGroups = [
    {
        id: 'languages',
        title: 'Языки программирования и запросов',
        items: [
            { title: 'JavaScript', description: 'Добавляет интерактивность в веб-интерфейсы и используется в серверной разработке.', Icon: Braces },
            { title: 'TypeScript', description: 'Дополняет JavaScript проверкой типов и помогает выявлять ошибки в коде до запуска.', Icon: Code },
            { title: 'Python', description: 'Подходит для автоматизации, серверных приложений и обработки данных.', Icon: Terminal },
            { title: 'SQL', description: 'Позволяет выбирать, объединять и изменять данные в реляционных базах.', Icon: Database }
        ]
    },
    {
        id: 'tools',
        title: 'Библиотеки и инструменты',
        items: [
            { title: 'React', description: 'Библиотека для сборки интерфейсов из переиспользуемых компонентов.', Icon: Layers },
            { title: 'Node.js', description: 'Среда для запуска JavaScript вне браузера, например для API и инструментов разработки.', Icon: Server },
            { title: 'Git', description: 'Хранит историю изменений и помогает объединять работу нескольких разработчиков.', Icon: GitBranch },
            { title: 'Vitest', description: 'Запускает автоматические тесты JavaScript и TypeScript.', Icon: FlaskConical }
        ]
    }
];
