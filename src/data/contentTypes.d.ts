export interface ContentImage {
    src: string;
    alt: string;
    width: number;
    height: number;
}

export interface PreviewEntry {
    id: string;
    title: string;
    summary: string;
    /** Publication or event date in YYYY-MM-DD format. */
    date?: string;
    image?: ContentImage;
}

export interface ProfileEntry {
    id: string;
    name: string;
    bio: string;
    image?: ContentImage;
}

export interface TeacherEntry extends ProfileEntry {
    subjects: string[];
}

export interface ProjectEntry extends PreviewEntry {
    category: string;
    url?: string;
}

export interface NewsEntry extends PreviewEntry {
    category: string;
    date: string;
    paragraphs: string[];
}

export interface OpportunityEntry extends PreviewEntry {
    url?: string;
}
