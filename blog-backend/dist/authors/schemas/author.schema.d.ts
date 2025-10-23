import { Document } from 'mongoose';
export declare class Author extends Document {
    nickname: string;
    slug: string;
    avatar?: string;
    qqEmail?: string;
    github?: string;
    bio?: string;
    bioHtml?: string;
    role: 'author' | 'editor' | 'admin';
    status: 'active' | 'inactive';
    postsCount: number;
}
export declare const AuthorSchema: import("mongoose").Schema<Author, import("mongoose").Model<Author, any, any, any, Document<unknown, any, Author, any, {}> & Author & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Author, Document<unknown, {}, import("mongoose").FlatRecord<Author>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Author> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
