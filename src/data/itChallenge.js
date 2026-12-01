export const challengeQuestions = [
    {
        id: 'algorithm',
        topic: 'Основы программирования',
        prompt: 'Что такое алгоритм?',
        options: ['Язык программирования', 'Последовательность шагов для решения задачи', 'Место хранения данных', 'Файл с результатом программы'],
        correctIndex: 1,
        explanation: 'Алгоритм описывает порядок действий для решения задачи. Его можно записать словами, схемой или кодом.'
    },
    {
        id: 'loop',
        topic: 'Основы программирования',
        prompt: 'Что выведет этот цикл?',
        code: 'for (let i = 0; i < 3; i++) {\n  console.log(i);\n}',
        options: ['1, 2, 3', '0, 1, 2, 3', '3', '0, 1, 2'],
        correctIndex: 3,
        explanation: 'Индекс начинается с 0. При i = 3 условие i < 3 становится ложным, поэтому 3 не выводится.'
    },
    {
        id: 'java',
        topic: 'Java',
        prompt: 'Какой тип в Java предназначен для целых чисел?',
        options: ['int', 'String', 'boolean', 'double'],
        correctIndex: 0,
        explanation: 'int хранит целые числа. double предназначен для чисел с плавающей точкой, boolean — для логических значений, а String — для текста.'
    },
    {
        id: 'html',
        topic: 'HTML',
        prompt: 'Какой HTML-элемент создаёт ссылку на другую страницу?',
        options: ['<button>', '<p>', '<a>', '<section>'],
        correctIndex: 2,
        explanation: 'Элемент <a> с атрибутом href создаёт ссылку. href задаёт адрес страницы или другого ресурса.'
    },
    {
        id: 'css',
        topic: 'CSS',
        prompt: 'Какое CSS-свойство задаёт внутренний отступ элемента?',
        options: ['margin', 'padding', 'border', 'gap'],
        correctIndex: 1,
        explanation: 'padding задаёт расстояние между содержимым элемента и его рамкой. margin задаёт внешний отступ.'
    },
    {
        id: 'javascript',
        topic: 'JavaScript',
        prompt: 'Что вернёт выражение 3 === "3"?',
        options: ['true', '3', 'undefined', 'false'],
        correctIndex: 3,
        explanation: 'Строгое сравнение === учитывает типы значений. Здесь число сравнивается со строкой, поэтому результат — false.'
    },
    {
        id: 'git-status',
        topic: 'Git',
        prompt: 'Какая команда Git покажет состояние рабочего дерева?',
        options: ['git status', 'git log', 'git clone', 'git pull'],
        correctIndex: 0,
        explanation: 'git status показывает изменения в рабочем дереве, подготовленные к коммиту изменения и неотслеживаемые файлы.'
    },
    {
        id: 'git-commit',
        topic: 'Git',
        prompt: 'Какой командой сохраняют подготовленные изменения в истории Git?',
        options: ['git add', 'git diff', 'git commit', 'git branch'],
        correctIndex: 2,
        explanation: 'git add подготавливает изменения, а git commit записывает подготовленное состояние в историю репозитория.'
    }
];
