import { AuthorsService } from './authors.service';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';
export declare class AuthorsController {
    private readonly authorsService;
    constructor(authorsService: AuthorsService);
    create(dto: CreateAuthorDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/author.schema").Author, {}, {}> & import("./schemas/author.schema").Author & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").FlattenMaps<import("./schemas/author.schema").Author> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("./schemas/author.schema").Author, {}, {}> & import("./schemas/author.schema").Author & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./schemas/author.schema").Author, "find", {}>;
    findOne(id: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("./schemas/author.schema").Author> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("./schemas/author.schema").Author, {}, {}> & import("./schemas/author.schema").Author & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./schemas/author.schema").Author, "findOne", {}>;
    update(id: string, dto: UpdateAuthorDto): Promise<import("mongoose").FlattenMaps<import("./schemas/author.schema").Author> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
