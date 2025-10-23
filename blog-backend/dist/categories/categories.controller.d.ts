import { CategoriesService } from './categories.service';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
export declare class CategoriesController {
    private readonly categoriesService;
    constructor(categoriesService: CategoriesService);
    create(dto: CreateCategoryDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/category.schema").Category, {}, {}> & import("./schemas/category.schema").Category & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").FlattenMaps<import("./schemas/category.schema").Category> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("./schemas/category.schema").Category, {}, {}> & import("./schemas/category.schema").Category & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./schemas/category.schema").Category, "find", {}>;
    findOne(id: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("./schemas/category.schema").Category> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("./schemas/category.schema").Category, {}, {}> & import("./schemas/category.schema").Category & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./schemas/category.schema").Category, "findOne", {}>;
    update(id: string, dto: UpdateCategoryDto): Promise<import("mongoose").FlattenMaps<import("./schemas/category.schema").Category> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
