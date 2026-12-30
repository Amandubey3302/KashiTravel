import loaders from './generated/details';

export async function loadBlogDetails(slug) {
  return (await loaders[slug]()).default;
}
