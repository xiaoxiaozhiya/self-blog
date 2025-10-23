import { Model } from 'mongoose';
import { Post } from './schemas/post.schema';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
export declare class PostsService {
    private postModel;
    constructor(postModel: Model<Post>);
    create(dto: CreatePostDto): Promise<import("mongoose").Document<unknown, {}, Post, {}, {}> & Post & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").FlattenMaps<Post> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, Post, {}, {}> & Post & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, Post, "find", {}>;
    findOne(id: string): import("mongoose").Query<(import("mongoose").FlattenMaps<Post> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, Post, {}, {}> & Post & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, Post, "findOne", {}>;
    update(id: string, dto: UpdatePostDto): Promise<import("mongoose").FlattenMaps<Post> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
