import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export async function GET(context: APIContext) {
  const posts = await getCollection('blog', (post) => post.data.lang === 'ca');

  return rss({
    title: 'Blog de Nekoprogram',
    description: 'El blog personal de Nekoprogram',
    site: context.site!,
    items: posts.map((post) => {
      const slug = post.id.replace(/\.(md|mdx)$/i, '');
      return {
        title: post.data.title,
        pubDate: post.data.date,
        description: post.data.description,
        link: `/ca/blog/${slug}/`,
      };
    }),
  });
}