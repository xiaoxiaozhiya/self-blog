import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

@Schema({ timestamps: true })
export class Asset extends Document {
  @Prop({ required: true })
  url: string; // or path

  @Prop()
  fileName?: string;

  @Prop()
  mimeType?: string;

  @Prop()
  size?: number;

  @Prop()
  width?: number;

  @Prop()
  height?: number;

  @Prop()
  dominantColor?: string;

  @Prop()
  alt?: string;

  @Prop({ enum: ['uploaded', 'external'], default: 'uploaded' })
  source: 'uploaded' | 'external';

  @Prop({ unique: true })
  hash?: string;

  @Prop()
  license?: string;

  @Prop()
  copyright?: string;

  @Prop()
  author?: string;

  @Prop({ type: [String], default: [] })
  usedBy?: string[]; // postIds or other references
}

export const AssetSchema = SchemaFactory.createForClass(Asset);