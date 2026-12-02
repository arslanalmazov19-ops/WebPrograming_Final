import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Terminal as TerminalIcon } from 'lucide-react';
import TerminalPrompt from './TerminalPrompt';
import TypingCode from './TypingCode';
import { terminalDemos, terminalHelp } from '../../data/terminalDemos';

const replies = new Map([
    ['about', 'terminal.about'],
    ['skills', 'terminal.skills']
]);

const quickCommands = ['help', ...terminalDemos.keys()];
const initialTranscript = [{ id: 0, reply: 'terminal.welcome' }];

function renderReply(entry, t) {
    if (entry.demo) return t('terminal.result') + ' ' + entry.demo.output;
    if (entry.reply === 'help') {
        return terminalHelp.map(([command, description]) => command + ' — ' + t(description)).join('\n');
    }
    return t(entry.reply);
}

function TerminalEntry({ entry, latest, t }) {
    return (
        <li className="terminal-entry">
            {entry.command ? <p className="terminal-echo" translate="no"><span aria-hidden="true">$ </span>{entry.command}</p> : null}
            {entry.demo ? (
                <>
                    {latest
                        ? <TypingCode source={entry.demo.source} language={entry.demo.language} />
                        : <div className="terminal-code" translate="no"><p lang="en">{entry.demo.language}</p><pre><code>{entry.demo.source}</code></pre></div>}
                    <p className="terminal-result">{t('terminal.result')} <span translate="no">{entry.demo.output}</span></p>
                </>
            ) : <p>{renderReply(entry, t)}</p>}
        </li>
    );
}

export default function Terminal({ onDraftChange, onReaction }) {
    const { t } = useTranslation();
    const [session, setSession] = useState({ transcript: initialTranscript, history: [], announcement: null });
    const outputRef = useRef(null);
    const sequence = useRef(0);

    useEffect(() => {
        const output = outputRef.current;
        output.scrollTop = output.scrollHeight;
    }, [session.transcript]);

    function run(raw) {
        const command = raw.trim().replace(/\s+/g, ' ').toLowerCase();
        const demo = terminalDemos.get(command);
        const reply = command === 'help' ? 'help' : replies.get(command) ?? 'terminal.unknown';
        onReaction?.(demo ? 'demo' : reply === 'terminal.unknown' && command !== 'clear' ? 'unknown' : 'success');
        const entry = { id: ++sequence.current, command: raw.trim(), reply, demo };
        setSession(current => ({
            transcript: command === 'clear' ? [] : [...current.transcript.slice(-19), entry],
            history: [...current.history.slice(-29), { id: entry.id, command: entry.command }],
            announcement: command === 'clear' ? { reply: 'terminal.cleared' } : entry
        }));
    }

    return (
        <section className="terminal-panel" id="se-terminal" aria-labelledby="terminal-title" tabIndex={-1}>
            <div className="terminal-titlebar">
                <TerminalIcon size={20} aria-hidden="true" />
                <h2 id="terminal-title" lang="en" translate="no">SE Terminal</h2>
            </div>
            <p className="terminal-intro">{t('terminal.description')}</p>
            <div className="terminal-shortcuts" role="group" aria-label={t('terminal.shortcuts')}>
                {quickCommands.map(command => (
                    <button type="button" className="terminal-key" key={command} translate="no" onClick={() => run(command)}>
                        {command}
                    </button>
                ))}
            </div>
            <div className="terminal-output" ref={outputRef} role="region" aria-label={t('terminal.output')} tabIndex={0}>
                <ol role="list">
                    {session.transcript.map((entry, index) => (
                        <TerminalEntry key={entry.id} entry={entry} latest={index === session.transcript.length - 1} t={t} />
                    ))}
                </ol>
            </div>
            <div className="interactive-sr" role="status">{session.announcement ? renderReply(session.announcement, t) : null}</div>
            <TerminalPrompt history={session.history} onCommand={run} onDraftChange={onDraftChange} />
        </section>
    );
}
