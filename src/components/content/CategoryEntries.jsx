import { useId } from 'react';
import { useSearchParams } from 'react-router-dom';
import { EntryList } from './ContentLists';

export default function CategoryEntries({ entries, categories, allLabel, emptyMessage, getRoute, layout, kind }) {
    const controlId = useId();
    const [params, setParams] = useSearchParams();
    const requested = params.get('category');
    const selected = categories.some(category => category.id === requested) ? requested : '';
    const visible = selected ? entries.filter(entry => entry.category === selected) : entries;

    function changeCategory(event) {
        const next = new URLSearchParams(params);
        if (event.target.value) next.set('category', event.target.value);
        else next.delete('category');
        setParams(next);
    }

    return (
        <>
            <div className="category-bar">
                <label htmlFor={controlId}>Категория</label>
                <select id={controlId} name="category" value={selected} onChange={changeCategory}>
                    <option value="">{allLabel}</option>
                    {categories.map(({ id, label }) => <option key={id} value={id}>{label}</option>)}
                </select>
                <p role="status">Найдено записей: {visible.length}</p>
            </div>
            <EntryList
                entries={visible}
                categories={categories}
                emptyMessage={entries.length && selected ? 'В этой категории пока нет записей.' : emptyMessage}
                getRoute={getRoute}
                layout={layout}
                kind={entries.length && selected && !visible.length ? undefined : kind}
            />
        </>
    );
}
