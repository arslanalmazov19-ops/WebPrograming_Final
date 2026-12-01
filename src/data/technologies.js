import { Braces, Code, Database, FlaskConical, GitBranch, Layers, Server, Terminal } from 'lucide-react';

export const technologyGroups = [
    {
        id: 'languages',
        title: 'technologies.languages',
        items: [
            { title: 'JavaScript', description: 'technologies.javascript', Icon: Braces },
            { title: 'TypeScript', description: 'technologies.typescript', Icon: Code },
            { title: 'Python', description: 'technologies.python', Icon: Terminal },
            { title: 'SQL', description: 'technologies.sql', Icon: Database }
        ]
    },
    {
        id: 'tools',
        title: 'technologies.tools',
        items: [
            { title: 'React', description: 'technologies.react', Icon: Layers },
            { title: 'Node.js', description: 'technologies.node', Icon: Server },
            { title: 'Git', description: 'technologies.git', Icon: GitBranch },
            { title: 'Vitest', description: 'technologies.vitest', Icon: FlaskConical }
        ]
    }
];
