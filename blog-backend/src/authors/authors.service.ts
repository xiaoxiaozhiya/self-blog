import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Author } from './schemas/author.schema';
import { CreateAuthorDto } from './dto/create-author.dto';
import { UpdateAuthorDto } from './dto/update-author.dto';

@Injectable()
export class AuthorsService {
  constructor(@InjectModel(Author.name) private authorModel: Model<Author>) {}

  create(dto: CreateAuthorDto) {
    return this.authorModel.create(dto);
  }

  findAll() {
    return this.authorModel.find().sort({ createdAt: -1 }).lean();
  }

  findOne(id: string) {
    return this.authorModel.findById(id).lean();
  }

  async update(id: string, dto: UpdateAuthorDto) {
    const updated = await this.authorModel.findByIdAndUpdate(id, dto, { new: true }).lean();
    if (!updated) throw new NotFoundException('Author not found');
    return updated;
  }

  async remove(id: string) {
    const res = await this.authorModel.findByIdAndDelete(id).lean();
    if (!res) throw new NotFoundException('Author not found');
    return { deleted: true };
  }
}
