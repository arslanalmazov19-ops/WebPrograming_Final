type ContentLanguage = 'ru' | 'en';
type Localized<T> = T | {
    [Language in ContentLanguage]: Required<Pick<Record<ContentLanguage, T>, Language>>
        & Partial<Record<Exclude<ContentLanguage, Language>, T>>;
}[ContentLanguage];

export interface ContentImage {
    src: string;
    alt: Localized<string>;
    width: number;
    height: number;
    /** CSS object-position for cropped photos, e.g. "center 30%", so faces stay in view. */
    position?: string;
}

export interface PreviewEntry {
    id: string;
    title: Localized<string>;
    summary: Localized<string>;
    /** Publication or event date in YYYY-MM-DD format. */
    date?: string;
    image?: ContentImage;
}

export interface ProfileEntry {
    id: string;
    name: Localized<string>;
    bio: Localized<string>;
    image?: ContentImage;
}

export interface TeacherEntry extends ProfileEntry {
    subjects: Localized<string[]>;
}

export interface ProjectEntry extends PreviewEntry {
    category: string;
    author?: Localized<string>;
    url?: string;
}

export interface NewsEntry extends PreviewEntry {
    category: string;
    date: string;
    paragraphs: Localized<string[]>;
}

export interface OpportunityEntry extends PreviewEntry {
    url?: string;
}
