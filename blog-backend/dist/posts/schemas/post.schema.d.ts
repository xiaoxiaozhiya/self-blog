import { Document } from 'mongoose';
export declare class Post extends Document {
    title: string;
    slug: string;
    summary?: string;
    coverImage?: string;
    authorId: string;
    tags: string[];
    categories: string[];
    contentMarkdown?: string;
    contentHtml?: string;
    toc?: {
        id: string;
        text: string;
        depth: number;
    }[];
    images?: string[];
    wordCount: number;
    readingTimeMinutes: number;
    status: 'draft' | 'scheduled' | 'published' | 'archived';
    visibility: 'public' | 'unlisted' | 'private';
    publishedAt?: Date;
    viewCount: number;
    likeCount: number;
    commentCount: number;
    seo?: {
        title?: string;
        description?: string;
        keywords?: string[];
        canonicalUrl?: string;
        ogImage?: string;
    };
    isFeatured: boolean;
    pinWeight: number;
    seriesId?: string;
    mdMeta?: any;
    publishedRevision: number;
    lastBuildAt?: Date;
}
export declare const PostSchema: import("mongoose").Schema<Post, import("mongoose").Model<Post, any, any, any, Document<unknown, any, Post, any, {}> & Post & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Post, Document<unknown, {}, import("mongoose").FlatRecord<Post>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Post> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
