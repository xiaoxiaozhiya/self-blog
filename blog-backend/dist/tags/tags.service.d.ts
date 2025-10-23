import { Model } from 'mongoose';
import { Tag } from './schemas/tag.schema';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
export declare class TagsService {
    private tagModel;
    constructor(tagModel: Model<Tag>);
    create(dto: CreateTagDto): Promise<import("mongoose").Document<unknown, {}, Tag, {}, {}> & Tag & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").FlattenMaps<Tag> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, Tag, {}, {}> & Tag & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, Tag, "find", {}>;
    findOne(id: string): import("mongoose").Query<(import("mongoose").FlattenMaps<Tag> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, Tag, {}, {}> & Tag & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, Tag, "findOne", {}>;
    update(id: string, dto: UpdateTagDto): Promise<import("mongoose").FlattenMaps<Tag> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
