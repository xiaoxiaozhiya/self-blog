import { AssetsService } from './assets.service';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
export declare class AssetsController {
    private readonly assetsService;
    constructor(assetsService: AssetsService);
    create(dto: CreateAssetDto): Promise<import("mongoose").Document<unknown, {}, import("./schemas/asset.schema").Asset, {}, {}> & import("./schemas/asset.schema").Asset & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").FlattenMaps<import("./schemas/asset.schema").Asset> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, import("./schemas/asset.schema").Asset, {}, {}> & import("./schemas/asset.schema").Asset & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./schemas/asset.schema").Asset, "find", {}>;
    findOne(id: string): import("mongoose").Query<(import("mongoose").FlattenMaps<import("./schemas/asset.schema").Asset> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, import("./schemas/asset.schema").Asset, {}, {}> & import("./schemas/asset.schema").Asset & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, import("./schemas/asset.schema").Asset, "findOne", {}>;
    update(id: string, dto: UpdateAssetDto): Promise<import("mongoose").FlattenMaps<import("./schemas/asset.schema").Asset> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
