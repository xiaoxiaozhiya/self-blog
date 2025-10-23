import { TagsService } from './tags.service';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';
export declare class TagsController {
    private readonly tagsService;
    constructor(tagsService: TagsService);
    create(dto: CreateTagDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/tag.schema").Tag, {}, {}> & import("./schemas/tag.schema").Tag & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").FlattenMaps<import("./schemas/tag.schema").Tag> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("./schemas/tag.schema").Tag, {}, {}> & import("./schemas/tag.schema").Tag & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./schemas/tag.schema").Tag, "find", {}>;
    findOne(id: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("./schemas/tag.schema").Tag> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("./schemas/tag.schema").Tag, {}, {}> & import("./schemas/tag.schema").Tag & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./schemas/tag.schema").Tag, "findOne", {}>;
    update(id: string, dto: UpdateTagDto): Promise<import("mongoose").FlattenMaps<import("./schemas/tag.schema").Tag> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
