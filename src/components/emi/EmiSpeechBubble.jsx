import { useEffect, useState } from 'react';

const letterMs = 30;

export default function EmiSpeechBubble({ message, speech, motion }) {
    const [length, setLength] = useState(1);
    const characters = Array.from(message);

    useEffect(() => {
        if (!motion) return;
        let typing;
        function reveal() {
            const next = Math.min(characters.length, 1 + Math.floor((performance.now() - speech.started) / letterMs));
            setLength(next);
            if (next < characters.length) typing = window.setTimeout(reveal, letterMs);
        }
        typing = window.setTimeout(reveal, letterMs);
        return () => window.clearTimeout(typing);
    }, [characters.length, motion, speech.started]);

    return (
        <span className="emi-tip" aria-hidden="true" style={{ '--emi-speech-duration': speech.duration + 'ms' }}>
            <span className="emi-tip-size">{message}</span>
            <span>{motion ? characters.slice(0, length).join('') : message}</span>
        </span>
    );
}

