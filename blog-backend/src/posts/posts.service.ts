import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Post } from './schemas/post.schema';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
  constructor(@InjectModel(Post.name) private postModel: Model<Post>) {}

  create(dto: CreatePostDto) {
    return this.postModel.create(dto);
  }

  findAll() {
    return this.postModel
      .find({ status: 'published' })
      .sort({ publishedAt: -1 })
      .lean();
  }

  findOne(id: string) {
    return this.postModel.findById(id).lean();
  }

  async update(id: string, dto: UpdatePostDto) {
    const updated = await this.postModel.findByIdAndUpdate(id, dto, { new: true }).lean();
    if (!updated) throw new NotFoundException('Post not found');
    return updated;
  }

  async remove(id: string) {
    const res = await this.postModel.findByIdAndDelete(id).lean();
    if (!res) throw new NotFoundException('Post not found');
    return { deleted: true };
  }
}
