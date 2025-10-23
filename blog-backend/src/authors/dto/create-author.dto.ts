import { IsEmail, IsEnum, IsOptional, IsString, IsUrl, Matches } from 'class-validator';

export class CreateAuthorDto {
  @IsString()
  nickname: string;

  @IsString()
  @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/)
  slug: string;

  @IsOptional()
  @IsUrl()
  avatar?: string;

  @IsOptional()
  @IsEmail()
  qqEmail?: string;

  @IsOptional()
  @IsString()
  github?: string;

  @IsOptional()
  @IsString()
  bio?: string;

  @IsOptional()
  @IsString()
  bioHtml?: string;

  @IsOptional()
  @IsEnum(['author', 'editor', 'admin'] as any)
  role?: 'author' | 'editor' | 'admin';

  @IsOptional()
  @IsEnum(['active', 'inactive'] as any)
  status?: 'active' | 'inactive';
}