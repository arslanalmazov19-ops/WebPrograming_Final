import { useTranslation } from 'react-i18next';
import { useId, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';

export default function Roadmap({ stages }) {
    const { t } = useTranslation();
    const id = useId();
    const tabList = useRef(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const active = stages.find(stage => stage.year === searchParams.get('year')) ?? stages[0];

    function selectYear(year) {
        if (year === active.year) return;
        const next = new URLSearchParams(searchParams);
        next.set('year', year);
        setSearchParams(next, { preventScrollReset: true });
    }

    function handleKeyDown(event, index) {
        let nextIndex;
        switch (event.key) {
            case 'ArrowLeft':
                nextIndex = (index - 1 + stages.length) % stages.length;
                break;
            case 'ArrowRight':
                nextIndex = (index + 1) % stages.length;
                break;
            case 'Home':
                nextIndex = 0;
                break;
            case 'End':
                nextIndex = stages.length - 1;
                break;
            default:
                return;
        }
        event.preventDefault();
        tabList.current.children[nextIndex].focus();
        selectYear(stages[nextIndex].year);
    }

    return (
        <div className="roadmap" style={{ '--roadmap-progress': (stages.indexOf(active) + 1) / stages.length }}>
            <div className="roadmap-tabs" role="tablist" aria-label={t('curriculum.yearLabel')} ref={tabList}>
                {stages.map(({ year, title }, index) => (
                    <button
                        type="button"
                        role="tab"
                        id={id + '-tab-' + year}
                        key={year}
                        aria-controls={id + '-panel-' + year}
                        aria-selected={year === active.year}
                        tabIndex={year === active.year ? 0 : -1}
                        onClick={() => selectYear(year)}
                        onKeyDown={event => handleKeyDown(event, index)}
                    >
                        <span className="roadmap-tab-year">{t('curriculum.year', { year })}</span>
                        <span className="roadmap-tab-title">{t(title)}</span>
                    </button>
                ))}
            </div>
            {stages.map(({ year, title, milestones }) => (
                <div
                    className="roadmap-panel"
                    key={year}
                    role="tabpanel"
                    id={id + '-panel-' + year}
                    aria-labelledby={id + '-tab-' + year}
                    hidden={year !== active.year}
                    tabIndex={0}
                >
                    <h2>{t(title)}</h2>
                    <ol className="roadmap-milestones" role="list">
                        {milestones.map((milestone, index) => (
                            <li key={milestone} style={{ '--roadmap-order': index }}>{t(milestone)}</li>
                        ))}
                    </ol>
                </div>
            ))}
        </div>
    );
}
