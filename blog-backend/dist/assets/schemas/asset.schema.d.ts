import { Document } from 'mongoose';
export declare class Asset extends Document {
    url: string;
    fileName?: string;
    mimeType?: string;
    size?: number;
    width?: number;
    height?: number;
    dominantColor?: string;
    alt?: string;
    source: 'uploaded' | 'external';
    hash?: string;
    license?: string;
    copyright?: string;
    author?: string;
    usedBy?: string[];
}
export declare const AssetSchema: import("mongoose").Schema<Asset, import("mongoose").Model<Asset, any, any, any, Document<unknown, any, Asset, any, {}> & Asset & Required<{
    _id: unknown;
}> & {
    __v: number;
}, any>, {}, {}, {}, {}, import("mongoose").DefaultSchemaOptions, Asset, Document<unknown, {}, import("mongoose").FlatRecord<Asset>, {}, import("mongoose").ResolveSchemaOptions<import("mongoose").DefaultSchemaOptions>> & import("mongoose").FlatRecord<Asset> & Required<{
    _id: unknown;
}> & {
    __v: number;
}>;
