import { IsArray, IsDateString, IsEnum, IsObject, IsOptional, IsString, Matches } from 'class-validator';

export class CreatePostDto {
  @IsString()
  title: string;

  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  slug: string;

  @IsOptional()
  @IsString()
  summary?: string;

  @IsOptional()
  @IsString()
  coverImage?: string; // asset id

  @IsString()
  authorId: string;

  @IsArray()
  @IsOptional()
  tags?: string[];

  @IsArray()
  @IsOptional()
  categories?: string[];

  @IsOptional()
  @IsString()
  contentMarkdown?: string;

  @IsOptional()
  @IsString()
  contentHtml?: string;

  @IsOptional()
  @IsArray()
  images?: string[];

  @IsOptional()
  @IsEnum(['draft', 'scheduled', 'published', 'archived'] as any)
  status?: 'draft' | 'scheduled' | 'published' | 'archived';

  @IsOptional()
  @IsEnum(['public', 'unlisted', 'private'] as any)
  visibility?: 'public' | 'unlisted' | 'private';

  @IsOptional()
  @IsDateString()
  publishedAt?: string;

  @IsOptional()
  @IsObject()
  seo?: { title?: string; description?: string; keywords?: string[]; canonicalUrl?: string; ogImage?: string };

  @IsOptional()
  @IsString()
  seriesId?: string;
}