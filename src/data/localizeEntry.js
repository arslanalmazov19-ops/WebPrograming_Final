const textFields = ['name', 'bio', 'subjects', 'title', 'summary', 'paragraphs', 'author'];

function localize(value, language) {
    if (value == null || typeof value === 'string' || Array.isArray(value)) return value;
    return language === 'en' ? value.en ?? value.ru : value.ru ?? value.en;
}

export function localizeEntry(entry, language) {
    const localized = { ...entry };
    for (const field of textFields) {
        if (field in entry) localized[field] = localize(entry[field], language);
    }
    if (entry.image) {
        localized.image = { ...entry.image, alt: localize(entry.image.alt, language) };
    }
    return localized;
}
