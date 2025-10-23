import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Tag } from './schemas/tag.schema';
import { CreateTagDto } from './dto/create-tag.dto';
import { UpdateTagDto } from './dto/update-tag.dto';

@Injectable()
export class TagsService {
  constructor(@InjectModel(Tag.name) private tagModel: Model<Tag>) {}

  create(dto: CreateTagDto) {
    return this.tagModel.create(dto);
  }

  findAll() {
    return this.tagModel.find().sort({ usageCount: -1, createdAt: -1 }).lean();
  }

  findOne(id: string) {
    return this.tagModel.findById(id).lean();
  }

  async update(id: string, dto: UpdateTagDto) {
    const updated = await this.tagModel.findByIdAndUpdate(id, dto, { new: true }).lean();
    if (!updated) throw new NotFoundException('Tag not found');
    return updated;
  }

  async remove(id: string) {
    const res = await this.tagModel.findByIdAndDelete(id).lean();
    if (!res) throw new NotFoundException('Tag not found');
    return { deleted: true };
  }
}
