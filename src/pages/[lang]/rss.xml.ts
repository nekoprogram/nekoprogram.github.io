import rss from '@astrojs/rss';
import { getCollection } from 'astro:content';
import type { APIContext } from 'astro';

export function getStaticPaths() {
  return [
    { params: { lang: 'ca' } },
    { params: { lang: 'en' } },
    { params: { lang: 'es' } },
    { params: { lang: 'ja' } },
  ];
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as 'ca' | 'en' | 'es' | 'ja';
  const posts = await getCollection('blog', (post) => post.data.lang === lang);
  const title = {
    ca: 'Blog de Nekoprogram',
    en: 'Nekoprogram Blog',
    es: 'Blog de Nekoprogram',
    ja: 'Nekoprogramブログ',
  }[lang];

  return rss({
    title,
    description: {
      ca: 'El blog personal de Nekoprogram',
      en: 'Nekoprogram personal blog',
      es: 'Blog personal de Nekoprogram',
      ja: 'Nekoprogramの個人ブログ',
    }[lang],
    site: context.site!,
    xmlns: {
      content: 'http://purl.org/rss/1.0/modules/content/',
    },
    items: posts.map((post) => {
      const slug = post.id.replace(/\.(md|mdx)$/i, '');
      const rawCover = (post.data as { coverImage?: string }).coverImage;
      const imageUrl = rawCover
        ? new URL(rawCover.replace(/^\.\//, '/'), context.site!).href
        : '';

      return {
        title: post.data.title,
        pubDate: post.data.date,
        description: post.data.description,
        link: `/${lang}/blog/${slug}/`,
        customData: imageUrl
          ? `<content:encoded><![CDATA[<p><img src="${imageUrl}" alt="${post.data.title}" /></p><p>${post.data.description}</p>]]></content:encoded>`
          : '',
      };
    }),
  });
}