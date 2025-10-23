export declare class CreateAssetDto {
    url: string;
    fileName?: string;
    mimeType?: string;
    size?: number;
    width?: number;
    height?: number;
    dominantColor?: string;
    alt?: string;
    source: 'uploaded' | 'external';
    hash?: string;
}
