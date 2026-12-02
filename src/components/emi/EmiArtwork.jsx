import { memo, useId } from 'react';

const expressions = {
    idle: ['M66 57q8-2 17 0', 'M100 54q8-2 16 0'],
    greeting: ['M64 59q9-15 20-1', 'M99 56q8-14 18-1'],
    typing: ['M67 57l16 6', 'M99 62l16-7']
};

const displayMarks = {
    surprised: 'M0-15l0 16m0 9v1',
    thinking: 'M-10-9c0-11 21-11 21 0 0 8-11 7-11 15m0 8v1',
    happy: 'M0 14C-4 10-18 .5-18-7c0-12 15-13 18-3 4-10 18-9 18 3C18 .5 4 10 0 14Z',
    coding: 'M-10-10l-12 10 12 10m7 6 7-32m6 6 12 10-12 10',
    success: 'M-17 1l11 10 23-22'
};

const hood = 'M28 64C30 44 44 22 62 17C84 11 104 19 119 33C134 48 139 66 129 79C118 92 98 95 86 103C72 97 55 93 43 85C32 79 26 73 28 64Z';
const hoodOpening = 'M43 65C44 51 57 34 74 27C83 23 93 24 102 29C116 37 128 51 129 63C130 78 108 89 86 99C67 90 43 83 43 65Z';
const nearEar = 'M33 43C29 38 29 24 33 13C36 3 43 2 51 7C59 10 66 15 70 19C58 23 47 35 40 43Q36 46 33 43Z';
const farEar = 'M91 17C98 11 106 6 113 5C120 4 123 17 123 32Q108 23 91 17Z';
const farOrbit = 'M22 16a61 8 0 0 1 122 0';
const nearOrbit = 'M22 16a61 8 0 0 0 122 0';

function Palette({ id }) {
    return (
        <defs>
            <linearGradient id={id + 'cloth'} x1="22%" y1="10%" x2="72%" y2="100%">
                <stop stopColor="#fff" /><stop offset=".37" stopColor="#f8faff" />
                <stop offset=".75" stopColor="#d5e0f2" /><stop offset="1" stopColor="#91a7ca" />
            </linearGradient>
            <linearGradient id={id + 'hood'} x1="61%" y1="13%" x2="24%" y2="93%">
                <stop stopColor="#fff" /><stop offset=".33" stopColor="#f1f6ff" />
                <stop offset=".69" stopColor="#becde6" /><stop offset="1" stopColor="#829bc3" />
            </linearGradient>
            <linearGradient id={id + 'ear'} x1="10%" y1="100%" x2="75%" y2="0%">
                <stop stopColor="#192a49" /><stop offset=".53" stopColor="#374e73" /><stop offset="1" stopColor="#6d84a6" />
            </linearGradient>
            <radialGradient id={id + 'earGlow'} cx="46%" cy="56%" r="64%">
                <stop stopColor="#ccfbff" /><stop offset=".51" stopColor="#93e3ff" /><stop offset="1" stopColor="#568cb9" />
            </radialGradient>
            <linearGradient id={id + 'lining'} x1="22%" y1="0%" x2="74%" y2="100%">
                <stop stopColor="#899ec3" /><stop offset=".31" stopColor="#d4dff1" />
                <stop offset=".65" stopColor="#f8fbff" /><stop offset="1" stopColor="#b2c4e6" />
            </linearGradient>
            <radialGradient id={id + 'face'} cx="54%" cy="74%" r="73%">
                <stop stopColor="#25385e" /><stop offset=".78" stopColor="#111d38" /><stop offset="1" stopColor="#090f24" />
            </radialGradient>
            <radialGradient id={id + 'blush'}>
                <stop stopColor="#fa8cb2" stopOpacity=".9" /><stop offset="1" stopColor="#ed79ad" stopOpacity="0" />
            </radialGradient>
            <linearGradient id={id + 'cyan'}>
                <stop stopColor="#2979d3" /><stop offset=".29" stopColor="#64d8ff" />
                <stop offset=".74" stopColor="#baf9ff" /><stop offset="1" stopColor="#50b8fc" />
            </linearGradient>
            <radialGradient id={id + 'floor'}>
                <stop stopColor="#54caff" stopOpacity=".4" /><stop offset="1" stopColor="#49aaff" stopOpacity="0" />
            </radialGradient>
        </defs>
    );
}

function Halo({ paint, foreground = false }) {
    const arc = foreground ? nearOrbit : farOrbit;
    return (
        <g className={foreground ? 'emi-halo-front' : 'emi-halo-back'} transform="rotate(-7 83 16)" fill="none" strokeLinecap="round">
            <path d={arc} stroke="#3badfa" strokeWidth={foreground ? 6 : 5} opacity=".24" />
            <path d={arc} stroke={paint('cyan')} strokeWidth={foreground ? 2.9 : 2.2} />
            <path d={arc} stroke="#defbff" strokeWidth={foreground ? 1.15 : .8} />
        </g>
    );
}

function FaceDisplay({ state }) {
    const eyes = expressions[state];
    if (eyes) {
        return (
            <g className="emi-display" transform="translate(-6)">
                <g className="emi-eye-look">
                    <g className="emi-eye-blink" fill="none" strokeLinecap="round">
                        {eyes.map(eye => (
                            <g key={eye}>
                                <path d={eye} stroke="#48b7ff" strokeWidth="6" opacity=".3" />
                                <path className="emi-eye" d={eye} stroke="#a5f2ff" strokeWidth="2.8" />
                            </g>
                        ))}
                    </g>
                </g>
            </g>
        );
    }

    const mark = displayMarks[state === 'unknown' ? 'thinking' : state];
    return (
        <g className="emi-display emi-face-symbol" data-symbol={state} transform="translate(86 55)" fill="#baf4ff">
            {state === 'loading' ? (
                [-13, 0, 13].map(x => <circle className="emi-loading-dot" key={x} cx={x} r="4" />)
            ) : state === 'sleeping' ? (
                <text textAnchor="middle" y="8" fontSize="24" fontWeight="800">Zzz</text>
            ) : (
                <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d={mark} stroke="#42b9ff" strokeWidth="8" opacity=".32" />
                    <path d={mark} stroke="#baf4ff" strokeWidth="3.5" fill={state === 'happy' ? '#77d7ff' : 'none'} />
                </g>
            )}
        </g>
    );
}

function Hood({ paint, state }) {
    return (
        <g className="emi-head-look">
            <Halo paint={paint} />
            <path d={farEar} fill={paint('ear')} stroke="#a5bfd8" strokeWidth="1.1" />
            <path d="M101 19q7-8 13-9 4 2 5 16Z" fill={paint('earGlow')} />
            <path d={hood} fill={paint('hood')} stroke="#a1bdd7" strokeWidth="1.4" />
            <path d="M30 65Q35 38 62 21Q76 13 93 20M34 77q10 10 25 14" fill="none" stroke="#e9f5ff" strokeWidth="1.4" strokeLinecap="round" />
            <path d="M77 18q9 0 18 6m-63 45q9 14 27 21" fill="none" stroke="#90a7c9" strokeWidth="1.2" opacity=".48" strokeLinecap="round" />
            <path d={nearEar} fill={paint('ear')} stroke="#91aecb" strokeWidth="1.3" />
            <path d="M40 34c-3-6-3-16 1-21 4-5 15 1 22 7-10 5-16 10-23 14Z" fill={paint('earGlow')} />
            <Halo paint={paint} foreground />
            <path d={hoodOpening} fill={paint('face')} stroke={paint('lining')} strokeWidth="4.2" strokeLinejoin="round" />
            <path d="M48 61C52 47 65 33 82 29Q94 26 106 36C91 28 65 39 48 61Z" fill="#617da2" opacity=".22" />
            <path d="M48 71q10 15 38 24 21-9 32-20" fill="none" stroke="#6b83ab" strokeWidth="1.7" opacity=".43" strokeLinecap="round" />
            <ellipse cx="60" cy="70" rx="10" ry="6" fill={paint('blush')} />
            <ellipse cx="111" cy="67" rx="10" ry="6" fill={paint('blush')} />
            <path d="M56 71h.2m4-3h.2m4 3h.2m41-2h.2m4-3h.2m4 2h.2" fill="none" stroke="#ffd0df" strokeWidth="2" strokeLinecap="round" />
            <FaceDisplay key={state} state={state} />
        </g>
    );
}

function Hand({ paint }) {
    return (
        <g className="emi-hand">
            <path d="M-6 1q-2-4-3-6c-1-2 1-4 3-2l2 2-1-7c0-3 3-3 4 0l1 5v-7c0-3 3-3 4 0l.5 7 1-4c1-2 4-1 3 1L7 0q-1 6-7 6-4 0-6-5Z" fill={paint('face')} stroke="#7eabcf" strokeWidth="1" />
            <path d="M-2 1q2-4 6-3" fill="none" stroke="#597fa4" strokeWidth=".9" strokeLinecap="round" />
        </g>
    );
}

function Arms({ paint, typing, waving }) {
    return (
        <>
            <path d="M62 92C56 90 52 94 48 100L39 111Q35 117 39 122L52 127Q58 129 62 124L68 107Q70 98 62 92Z" fill={paint('cloth')} stroke="#8ea4c9" strokeWidth="1.2" />
            <path d="M46 108q-4 6-5 9m16-17q5 5 3 12" fill="none" stroke="#fff" strokeWidth="1.4" opacity=".7" strokeLinecap="round" />
            <text x="52" y="111" textAnchor="middle" fontSize="8" fontWeight="850" fill="#254475" transform="rotate(12 52 111)">EC</text>
            {typing ? (
                <>
                    <path d="M40 116q-4 9 3 13 8 3 28-6l-2-8-12 3-2-4" fill={paint('cloth')} stroke="#91a8cc" strokeWidth="1.2" />
                    <path d="M105 91q8 2 14 13l4 12q2 8-5 11l-20-5 2-8 12 2-7-13Z" fill={paint('cloth')} stroke="#91a8cc" strokeWidth="1.2" />
                    <g transform="translate(71 121) rotate(82) scale(.59)"><g className="emi-key-left"><Hand paint={paint} /></g></g>
                    <g transform="translate(99 121) rotate(-83) scale(.59)"><g className="emi-key-right"><Hand paint={paint} /></g></g>
                </>
            ) : (
                <>
                    <g transform="translate(47 126) rotate(151) scale(.66)"><Hand paint={paint} /></g>
                    <path d="M39 119q8 0 16 7" fill="none" stroke={paint('lining')} strokeWidth="3.7" strokeLinecap="round" />
                    {waving ? (
                        <>
                            <path d="M102 89q6 2 12 6l7-11q3-4 9-1 4 2 2 8l-8 17q-6 10-15 7-8-3-10-10Z" fill={paint('cloth')} stroke="#94abd1" strokeWidth="1.2" />
                            <g transform="translate(128 85) rotate(21) scale(.78)"><g className="emi-wave"><Hand paint={paint} /></g></g>
                            <path d="M121 87q5 5 11 4" fill="none" stroke="#87a6d2" strokeWidth="3" />
                        </>
                    ) : (
                        <>
                            <path d="M106 91q7 2 13 10l7 11q4 8-2 13-6 4-13-2l-8-16Z" fill={paint('cloth')} stroke="#94abd1" strokeWidth="1.2" />
                            <g transform="translate(121 125) rotate(194) scale(.57)"><Hand paint={paint} /></g>
                            <path d="M115 124q6-1 11-6" fill="none" stroke={paint('lining')} strokeWidth="3.3" />
                        </>
                    )}
                </>
            )}
        </>
    );
}

function Body({ paint, typing, waving }) {
    return (
        <g>
            <path d="M60 90Q81 86 103 91Q114 99 117 115L119 129Q118 135 109 137Q88 143 62 137Q50 135 51 129L52 107Q52 96 60 90Z" fill={paint('cloth')} stroke="#8ca3c9" strokeWidth="1.3" />
            <path d="M58 95q16 6 43 3l5 5q-30 1-47-4Z" fill="#889fc6" opacity=".38" />
            <path d="M58 126q7 0 11-6m39-21q4 11 5 18" fill="none" stroke="#91a7ca" strokeWidth="1.45" strokeLinecap="round" opacity=".65" />
            <path d="M52 129q26 11 66-1l-1 5q-5 6-27 7-19 1-34-5Z" fill={paint('lining')} stroke="#a1b5d3" strokeWidth="1" />
            <text x="91" y="117" textAnchor="middle" fontSize="13" fontWeight="850" letterSpacing=".3" fill="#284d72" transform="rotate(-4 91 117)">EMI</text>
            <Arms paint={paint} typing={typing} waving={waving} />
            {typing ? (
                <g>
                    <path d="M64 134h36l8 4-4 3H60l-4-3Z" fill="#8ba7d0" stroke="#4f709b" strokeWidth="1.3" />
                    <path d="M64 122h36l-3 15H67Z" fill="#172a49" stroke="#86c9f6" strokeWidth="1.4" strokeLinejoin="round" />
                    <path d="m79 126-3 3 3 3m6-6 3 3-3 3" fill="none" stroke="#abf1ff" strokeWidth="1.1" strokeLinecap="round" />
                </g>
            ) : null}
        </g>
    );
}

export default memo(function EmiArtwork({ state }) {
    const id = useId();
    const paint = name => `url(#${id + name})`;

    return (
        <svg className="emi-art" viewBox="11 0 145 158" aria-hidden="true" focusable="false" fontFamily="system-ui, sans-serif">
            <Palette id={id} />
            <ellipse cx="85" cy="149" rx="49" ry="9" fill={paint('floor')} />
            <ellipse cx="85" cy="150" rx="41" ry="6" fill="none" stroke="#59afe4" strokeWidth="3.2" opacity=".42" />
            <ellipse cx="85" cy="150" rx="39" ry="5.1" fill="none" stroke="#adeaff" strokeWidth="1.2" />
            <ellipse cx="85" cy="148" rx="27" ry="3.8" fill="none" stroke="#85d3fa" strokeWidth="1.1" opacity=".82" />
            <g className="emi-float">
                <Body paint={paint} typing={state === 'typing'} waving={state === 'greeting'} />
                <Hood paint={paint} state={state} />
            </g>
        </svg>
    );
});
