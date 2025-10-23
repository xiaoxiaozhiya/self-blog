import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document, Types } from 'mongoose';

@Schema({ timestamps: true })
export class Category extends Document {
  @Prop({ required: true })
  name: string;

  @Prop({ required: true, unique: true, lowercase: true, trim: true })
  slug: string;

  @Prop()
  description?: string;

  @Prop()
  color?: string;

  @Prop()
  icon?: string;

  @Prop({ type: Types.ObjectId, ref: 'Category', default: null })
  parentId?: string | null;

  @Prop({ type: [String], default: [] })
  path?: string[];

  @Prop({ default: 0 })
  usageCount: number;
}

export const CategorySchema = SchemaFactory.createForClass(Category);