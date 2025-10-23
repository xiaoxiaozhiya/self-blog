import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Post extends Document {
  @Prop({ required: true })
  title: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop()
  summary?: string;

  @Prop({ type: Types.ObjectId, ref: 'Asset' })
  coverImage?: string;

  @Prop({ type: Types.ObjectId, ref: 'Author', required: true })
  authorId: string;

  @Prop({ type: [Types.ObjectId], ref: 'Tag', default: [] })
  tags: string[];

  @Prop({ type: [Types.ObjectId], ref: 'Category', default: [] })
  categories: string[];

  @Prop()
  contentMarkdown?: string;

  @Prop()
  contentHtml?: string;

  @Prop({ type: [{ id: String, text: String, depth: Number }], default: [] })
  toc?: { id: string; text: string; depth: number }[];

  @Prop({ type: [Types.ObjectId], ref: 'Asset', default: [] })
  images?: string[];

  @Prop({ default: 0 })
  wordCount: number;

  @Prop({ default: 0 })
  readingTimeMinutes: number;

  @Prop({ enum: ['draft', 'scheduled', 'published', 'archived'], default: 'draft' })
  status: 'draft' | 'scheduled' | 'published' | 'archived';

  @Prop({ enum: ['public', 'unlisted', 'private'], default: 'public' })
  visibility: 'public' | 'unlisted' | 'private';

  @Prop()
  publishedAt?: Date;

  @Prop({ default: 0 })
  viewCount: number;

  @Prop({ default: 0 })
  likeCount: number;

  @Prop({ default: 0 })
  commentCount: number;

  @Prop({ type: Object })
  seo?: { title?: string; description?: string; keywords?: string[]; canonicalUrl?: string; ogImage?: string };

  @Prop({ default: false })
  isFeatured: boolean;

  @Prop({ default: 0 })
  pinWeight: number;

  @Prop({ type: Types.ObjectId, ref: 'Series' })
  seriesId?: string;

  @Prop({ type: Object })
  mdMeta?: any;

  @Prop({ default: 0 })
  publishedRevision: number;

  @Prop()
  lastBuildAt?: Date;
}

export const PostSchema = SchemaFactory.createForClass(Post);
PostSchema.index({ status: 1, publishedAt: -1 });