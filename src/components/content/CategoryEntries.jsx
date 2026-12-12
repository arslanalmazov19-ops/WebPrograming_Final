import { useTranslation } from 'react-i18next';
import { useId } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EntryList } from './ContentLists';

export default function CategoryEntries({ entries, categories, allLabel, emptyMessage, getRoute, layout, kind, renderImage }) {
    const { t } = useTranslation();
    const controlId = useId();
    const [params, setParams] = useSearchParams();
    const requested = params.get('category');
    const selected = categories.some(category => category.id === requested) ? requested : '';
    const visible = selected ? entries.filter(entry => entry.category === selected) : entries;

    function changeCategory(event) {
        const next = new URLSearchParams(params);
        if (event.target.value) next.set('category', event.target.value);
        else next.delete('category');
        setParams(next, { preventScrollReset: true });
    }

    return (
        <>
            <div className="category-bar">
                <label htmlFor={controlId}>{t('content.category')}</label>
                <select id={controlId} name="category" value={selected} onChange={changeCategory}>
                    <option value="">{allLabel}</option>
                    {categories.map(({ id, label }) => <option key={id} value={id}>{t(label)}</option>)}
                </select>
                <p role="status">{t('content.count', { count: visible.length })}</p>
            </div>
            <EntryList
                key={kind === 'news' ? selected : undefined}
                entries={visible}
                categories={categories}
                emptyMessage={entries.length && selected ? t('content.emptyCategory') : emptyMessage}
                getRoute={getRoute}
                layout={layout}
                renderImage={renderImage}
                kind={entries.length && selected && !visible.length ? undefined : kind}
            />
        </>
    );
}
