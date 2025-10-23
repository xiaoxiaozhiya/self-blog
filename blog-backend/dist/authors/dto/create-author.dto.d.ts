export declare class CreateAuthorDto {
    nickname: string;
    slug: string;
    avatar?: string;
    qqEmail?: string;
    github?: string;
    bio?: string;
    bioHtml?: string;
    role?: 'author' | 'editor' | 'admin';
    status?: 'active' | 'inactive';
}
