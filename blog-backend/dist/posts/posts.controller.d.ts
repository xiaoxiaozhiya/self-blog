import { PostsService } from './posts.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
export declare class PostsController {
    private readonly postsService;
    constructor(postsService: PostsService);
    create(dto: CreatePostDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/post.schema").Post, {}, {}> & import("./schemas/post.schema").Post & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").FlattenMaps<import("./schemas/post.schema").Post> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("./schemas/post.schema").Post, {}, {}> & import("./schemas/post.schema").Post & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./schemas/post.schema").Post, "find", {}>;
    findOne(id: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("./schemas/post.schema").Post> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("./schemas/post.schema").Post, {}, {}> & import("./schemas/post.schema").Post & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./schemas/post.schema").Post, "findOne", {}>;
    update(id: string, dto: UpdatePostDto): Promise<import("mongoose").FlattenMaps<import("./schemas/post.schema").Post> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
