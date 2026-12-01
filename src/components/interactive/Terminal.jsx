import { useEffect, useRef, useState } from 'react';
import { Terminal as TerminalIcon } from 'lucide-react';
import TerminalPrompt from './TerminalPrompt';
import TypingCode from './TypingCode';
import { terminalDemos, terminalHelp } from '../../data/terminalDemos';

const replies = new Map([
    ['help', terminalHelp.map(([command, description]) => command + ' — ' + description).join('\n')],
    ['about', 'Software Engineering — проектирование, разработка, тестирование и сопровождение программных продуктов.'],
    ['skills', 'Алгоритмы, программирование, тестирование, Git и командная работа.']
]);

const quickCommands = ['help', ...terminalDemos.keys()];
const initialTranscript = [{ id: 0, text: 'Введи help, чтобы увидеть доступные команды.' }];

function TerminalEntry({ entry, latest }) {
    return (
        <li className="terminal-entry">
            {entry.command ? <p className="terminal-echo"><span aria-hidden="true">$ </span>{entry.command}</p> : null}
            {entry.demo ? (
                <>
                    {latest
                        ? <TypingCode source={entry.demo.source} language={entry.demo.language} />
                        : <div className="terminal-code"><p lang="en" translate="no">{entry.demo.language}</p><pre><code>{entry.demo.source}</code></pre></div>}
                    <p className="terminal-result">Вывод примера: <span>{entry.demo.output}</span></p>
                </>
            ) : <p>{entry.text}</p>}
        </li>
    );
}

export default function Terminal() {
    const [session, setSession] = useState({ transcript: initialTranscript, history: [], announcement: '' });
    const outputRef = useRef(null);
    const sequence = useRef(0);

    useEffect(() => {
        const output = outputRef.current;
        output.scrollTop = output.scrollHeight;
    }, [session.transcript]);

    function run(raw) {
        const command = raw.trim().replace(/\s+/g, ' ').toLowerCase();
        const demo = terminalDemos.get(command);
        const text = replies.get(command) ?? 'Неизвестная команда. Введи help для списка команд.';
        const id = ++sequence.current;
        setSession(current => ({
            transcript: command === 'clear' ? [] : [...current.transcript.slice(-19), { id, command: raw.trim(), text, demo }],
            history: [...current.history.slice(-29), { id, command: raw.trim() }],
            announcement: command === 'clear' ? 'Экран очищен.' : demo ? 'Вывод примера: ' + demo.output : text
        }));
    }

    return (
        <section className="terminal-panel" id="se-terminal" aria-labelledby="terminal-title" tabIndex={-1}>
            <div className="terminal-titlebar">
                <TerminalIcon size={20} aria-hidden="true" />
                <h2 id="terminal-title" lang="en" translate="no">SE Terminal</h2>
            </div>
            <p className="terminal-intro">Демонстрационный терминал с готовыми примерами кода и вывода.</p>
            <div className="terminal-shortcuts" role="group" aria-label="Быстрые команды">
                {quickCommands.map(command => (
                    <button type="button" className="terminal-key" key={command} onClick={() => run(command)}>
                        {command}
                    </button>
                ))}
            </div>
            <div className="terminal-output" ref={outputRef} role="region" aria-label="Вывод терминала" tabIndex={0}>
                <ol role="list">
                    {session.transcript.map((entry, index) => (
                        <TerminalEntry key={entry.id} entry={entry} latest={index === session.transcript.length - 1} />
                    ))}
                </ol>
            </div>
            <div className="interactive-sr" role="status">{session.announcement}</div>
            <TerminalPrompt history={session.history} onCommand={run} />
        </section>
    );
}
