import 'dotenv/config';
import mongoose from 'mongoose';
import { AuthorSchema, Author } from '../src/authors/schemas/author.schema';
import { TagSchema, Tag } from '../src/tags/schemas/tag.schema';
import { CategorySchema, Category } from '../src/categories/schemas/category.schema';
import { AssetSchema, Asset } from '../src/assets/schemas/asset.schema';
import { PostSchema, Post } from '../src/posts/schemas/post.schema';

async function main() {
  const uri = process.env.MONGO_URI || 'mongodb://localhost:27017/blog';
  console.log(`[db:init] Connecting to ${uri}`);
  await mongoose.connect(uri, { autoIndex: true });

  const AuthorModel = mongoose.model(Author.name, AuthorSchema, 'authors');
  const TagModel = mongoose.model(Tag.name, TagSchema, 'tags');
  const CategoryModel = mongoose.model(Category.name, CategorySchema, 'categories');
  const AssetModel = mongoose.model(Asset.name, AssetSchema, 'assets');
  const PostModel = mongoose.model(Post.name, PostSchema, 'posts');

  console.log('[db:init] Syncing indexes...');
  await AuthorModel.syncIndexes();
  await TagModel.syncIndexes();
  await CategoryModel.syncIndexes();
  await AssetModel.syncIndexes();
  await PostModel.syncIndexes();

  console.log('[db:init] Collections ensured: authors, tags, categories, assets, posts');
  await mongoose.disconnect();
  console.log('[db:init] Done.');
}

main().catch((err) => {
  console.error('[db:init] Error:', err);
  process.exit(1);
});