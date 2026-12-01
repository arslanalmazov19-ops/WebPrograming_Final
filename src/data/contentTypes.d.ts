export interface ContentImage {
    // Use a URL under /images/, such as /images/projects/<filename>.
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
