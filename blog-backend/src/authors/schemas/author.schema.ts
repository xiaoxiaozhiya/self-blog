import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Author extends Document {
  @Prop({ required: true })
  nickname: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop()
  avatar?: string; // URL or assetId reference (string)

  @Prop()
  qqEmail?: string;

  @Prop()
  github?: string;

  @Prop()
  bio?: string;

  @Prop()
  bioHtml?: string;

  @Prop({ enum: ['author', 'editor', 'admin'], default: 'author' })
  role: 'author' | 'editor' | 'admin';

  @Prop({ enum: ['active', 'inactive'], default: 'active' })
  status: 'active' | 'inactive';

  @Prop({ default: 0 })
  postsCount: number;
}

export const AuthorSchema = SchemaFactory.createForClass(Author);