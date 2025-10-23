import { Model } from 'mongoose';
import { Author } from './schemas/author.schema';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';
export declare class AuthorsService {
    private authorModel;
    constructor(authorModel: Model<Author>);
    create(dto: CreateAuthorDto): Promise<import("mongoose").Document<unknown, {}, Author, {}, {}> & Author & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").FlattenMaps<Author> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, Author, {}, {}> & Author & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, Author, "find", {}>;
    findOne(id: string): import("mongoose").Query<(import("mongoose").FlattenMaps<Author> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, Author, {}, {}> & Author & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, Author, "findOne", {}>;
    update(id: string, dto: UpdateAuthorDto): Promise<import("mongoose").FlattenMaps<Author> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
