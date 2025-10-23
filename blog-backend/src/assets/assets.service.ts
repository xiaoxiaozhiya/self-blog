import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Asset } from './schemas/asset.schema';
import { CreateAssetDto } from './dto/create-asset.dto';
import { UpdateAssetDto } from './dto/update-asset.dto';

@Injectable()
export class AssetsService {
  constructor(@InjectModel(Asset.name) private assetModel: Model<Asset>) {}

  create(dto: CreateAssetDto) {
    return this.assetModel.create(dto);
  }

  findAll() {
    return this.assetModel.find().sort({ createdAt: -1 }).lean();
  }

  findOne(id: string) {
    return this.assetModel.findById(id).lean();
  }

  async update(id: string, dto: UpdateAssetDto) {
    const updated = await this.assetModel.findByIdAndUpdate(id, dto, { new: true }).lean();
    if (!updated) throw new NotFoundException('Asset not found');
    return updated;
  }

  async remove(id: string) {
    const res = await this.assetModel.findByIdAndDelete(id).lean();
    if (!res) throw new NotFoundException('Asset not found');
    return { deleted: true };
  }
}
