import { Model } from 'mongoose';
import { Asset } from './schemas/asset.schema';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';
export declare class AssetsService {
    private assetModel;
    constructor(assetModel: Model<Asset>);
    create(dto: CreateAssetDto): Promise<import("mongoose").Document<unknown, {}, Asset, {}, {}> & Asset & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }>;
    findAll(): import("mongoose").Query<(import("mongoose").FlattenMaps<Asset> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    })[], import("mongoose").Document<unknown, {}, Asset, {}, {}> & Asset & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, Asset, "find", {}>;
    findOne(id: string): import("mongoose").Query<(import("mongoose").FlattenMaps<Asset> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }) | null, import("mongoose").Document<unknown, {}, Asset, {}, {}> & Asset & Required<{
        _id: unknown;
    }> & {
        __v: number;
    }, {}, Asset, "findOne", {}>;
    update(id: string, dto: UpdateAssetDto): Promise<import("mongoose").FlattenMaps<Asset> & Required<{
        _id: import("mongoose").FlattenMaps<unknown>;
    }> & {
        __v: number;
    }>;
    remove(id: string): Promise<{
        deleted: boolean;
    }>;
}
