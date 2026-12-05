import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export function getStaticPaths() {
  return [{ params: { lang: 'es' } }, { params: { lang: 'ja' } }];
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as 'es' | 'ja';
  const posts = await getCollection('blog', (post) => post.data.lang === lang);

  return rss({
    title: `Nekoprogram Blog (${lang.toUpperCase()})`,
    description: 'Nekoprogram Personal Blog',
    site: context.site!,
    items: posts.map((post) => {
      const slug = post.id.replace(/\.(md|mdx)$/i, '');
      return {
        title: post.data.title,
        pubDate: post.data.date,
        description: post.data.description,
        link: `/${lang}/blog/${slug}/`,
      };
    }),
  });
}