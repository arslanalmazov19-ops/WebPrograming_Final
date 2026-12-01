export const terminalDemos = new Map([
    ['run java', {
        language: 'Java',
        source: 'class Main {\n    public static void main(String[] args) {\n        int total = 2 + 3;\n        System.out.println(total);\n    }\n}',
        output: '5'
    }],
    ['run python', {
        language: 'Python',
        source: 'numbers = [1, 2, 3]\nfor number in numbers:\n    print(number * number)',
        output: '1\n4\n9'
    }],
    ['run javascript', {
        language: 'JavaScript',
        source: "const names = ['Java', 'Python', 'JavaScript'];\nconsole.log(names.join(' / '));",
        output: 'Java / Python / JavaScript'
    }]
]);

export const terminalHelp = [
    ['help', 'Показать команды'],
    ['clear', 'Очистить экран'],
    ['about', 'О направлении Software Engineering'],
    ['skills', 'Навыки программной инженерии'],
    ['run java', 'Показать пример сложения'],
    ['run python', 'Показать пример цикла'],
    ['run javascript', 'Показать пример работы с массивом']
];
