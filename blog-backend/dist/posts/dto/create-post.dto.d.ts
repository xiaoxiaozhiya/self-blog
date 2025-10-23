export declare class CreatePostDto {
    title: string;
    slug: string;
    summary?: string;
    coverImage?: string;
    authorId: string;
    tags?: string[];
    categories?: string[];
    contentMarkdown?: string;
    contentHtml?: string;
    images?: string[];
    status?: 'draft' | 'scheduled' | 'published' | 'archived';
    visibility?: 'public' | 'unlisted' | 'private';
    publishedAt?: string;
    seo?: {
        title?: string;
        description?: string;
        keywords?: string[];
        canonicalUrl?: string;
        ogImage?: string;
    };
    seriesId?: string;
}
