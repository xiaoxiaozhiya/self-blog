import { IsEnum, IsOptional, IsString, IsUrl, IsNumber } from 'class-validator';

export class CreateAssetDto {
  @IsUrl()
  url: string;

  @IsOptional()
  @IsString()
  fileName?: string;

  @IsOptional()
  @IsString()
  mimeType?: string;

  @IsOptional()
  @IsNumber()
  size?: number;

  @IsOptional()
  @IsNumber()
  width?: number;

  @IsOptional()
  @IsNumber()
  height?: number;

  @IsOptional()
  @IsString()
  dominantColor?: string;

  @IsOptional()
  @IsString()
  alt?: string;

  @IsEnum(['uploaded', 'external'] as any)
  source: 'uploaded' | 'external';

  @IsOptional()
  @IsString()
  hash?: string;
}