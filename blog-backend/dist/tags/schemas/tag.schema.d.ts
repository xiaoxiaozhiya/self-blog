import { Document } from 'mongoose';
export declare class Tag extends Document {
    name: string;
    slug: string;
    description?: string;
    color?: string;
    icon?: string;
    usageCount: number;
}
export declare const TagSchema: import("mongoose").Schema<Tag, import("mongoose").Model<Tag, any, any, any, Document<unknown, any, Tag, any, {}> & Tag & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Tag, Document<unknown, {}, import("mongoose").FlatRecord<Tag>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Tag> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
