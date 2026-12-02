export const challengeQuestions = [
    {
        id: 'algorithm',
        topic: 'challenge.foundations',
        prompt: 'challenge.algorithm.prompt',
        options: ['challenge.algorithm.language', 'challenge.algorithm.steps', 'challenge.algorithm.storage', 'challenge.algorithm.file'],
        correctIndex: 1,
        explanation: 'challenge.algorithm.explanation'
    },
    {
        id: 'loop',
        topic: 'challenge.foundations',
        prompt: 'challenge.loop.prompt',
        code: 'for (let i = 0; i < 3; i++) {\n  console.log(i);\n}',
        options: ['1, 2, 3', '0, 1, 2, 3', '3', '0, 1, 2'],
        correctIndex: 3,
        explanation: 'challenge.loop.explanation'
    },
    {
        id: 'java',
        topic: 'Java',
        prompt: 'challenge.java.prompt',
        options: ['int', 'String', 'boolean', 'double'],
        correctIndex: 0,
        explanation: 'challenge.java.explanation'
    },
    {
        id: 'html',
        topic: 'HTML',
        prompt: 'challenge.html.prompt',
        options: ['<button>', '<p>', '<a>', '<section>'],
        correctIndex: 2,
        explanation: 'challenge.html.explanation'
    },
    {
        id: 'css',
        topic: 'CSS',
        prompt: 'challenge.css.prompt',
        options: ['margin', 'padding', 'border', 'gap'],
        correctIndex: 1,
        explanation: 'challenge.css.explanation'
    },
    {
        id: 'javascript',
        topic: 'JavaScript',
        prompt: 'challenge.javascript.prompt',
        options: ['true', '3', 'undefined', 'false'],
        correctIndex: 3,
        explanation: 'challenge.javascript.explanation'
    },
    {
        id: 'git-status',
        topic: 'Git',
        prompt: 'challenge.gitStatus.prompt',
        options: ['git status', 'git log', 'git clone', 'git pull'],
        correctIndex: 0,
        explanation: 'challenge.gitStatus.explanation'
    },
    {
        id: 'git-commit',
        topic: 'Git',
        prompt: 'challenge.gitCommit.prompt',
        options: ['git add', 'git diff', 'git commit', 'git branch'],
        correctIndex: 2,
        explanation: 'challenge.gitCommit.explanation'
    }
];
