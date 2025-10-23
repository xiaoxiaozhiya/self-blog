import { Model } from 'mongoose';
import { Category } from './schemas/category.schema';
import { CreateCategoryDto } from './dto/create-category.dto';
import { UpdateCategoryDto } from './dto/update-category.dto';
export declare class CategoriesService {
    private categoryModel;
    constructor(categoryModel: Model<Category>);
    create(dto: CreateCategoryDto): Promise<import("mongoose").Document<unknown, {}, Category, {}, {}> & Category & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").FlattenMaps<Category> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, Category, {}, {}> & Category & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, Category, "find", {}>;
    findOne(id: string): import("mongoose").Query<(import("mongoose").FlattenMaps<Category> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, Category, {}, {}> & Category & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, Category, "findOne", {}>;
    update(id: string, dto: UpdateCategoryDto): Promise<import("mongoose").FlattenMaps<Category> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
