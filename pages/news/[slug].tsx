import type { GetStaticPaths, GetStaticProps } from 'next';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { format } from 'date-fns';
import { Layout } from '../../components/Layout';
import { NEWS } from '../../data/news';
import type { NewsPost } from '../../lib/types';

export const getStaticPaths: GetStaticPaths = () => ({
  paths: NEWS.map(p => ({ params: { slug: p.slug } })),
  fallback: false,
});

export const getStaticProps: GetStaticProps = ({ params }) => ({
  props: { post: NEWS.find(p => p.slug === params?.slug) },
});

export default function PostPage({ post }: { post: NewsPost }) {
  const BP = process.env.NEXT_PUBLIC_BASE_PATH || '';

  return (
    <Layout title={post.title} description={post.excerpt}>
      <article className="container-p py-10 sm:py-14">
        <Link
          href="/news"
          className="inline-flex items-center gap-1 text-xs uppercase
                     tracking-widest text-fg-muted hover:text-brand-gold"
        >
          <ArrowLeft size={12} /> All news
        </Link>
        <header className="mt-4 max-w-3xl">
          <div className="text-[10px] uppercase tracking-widest text-brand-gold">
            {post.published_at && format(new Date(post.published_at), 'd MMMM yyyy')}
          </div>
          <h1 className="mt-2 font-display text-3xl sm:text-5xl">{post.title}</h1>
        </header>

        <hr className="gold" />

        <div
          className="prose max-w-3xl dark:prose-invert prose-p:text-fg
                     prose-headings:font-display prose-a:text-brand-gold"
          dangerouslySetInnerHTML={{
            __html: markdownToHtml(post.content || '').replace(/href="\//g, `href="${BP}/`),
          }}
        />
      </article>
    </Layout>
  );
}

/**
 * Минимальная md→html конверсия без тяжёлых зависимостей:
 * заголовки, параграфы, ссылки, bold/italic. Для полноценного рендера
 * постов админка может сохранять HTML напрямую.
 */
function markdownToHtml(md: string): string {
  if (!md) return '';
  return md
    .replace(/^### (.*)$/gim, '<h3>$1</h3>')
    .replace(/^## (.*)$/gim, '<h2>$1</h2>')
    .replace(/^# (.*)$/gim, '<h1>$1</h1>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.+?)\*/g, '<em>$1</em>')
    .replace(/\[(.+?)\]\((.+?)\)/g, '<a href="$2">$1</a>')
    .split(/\n{2,}/)
    .map(block => /^<h[1-3]>/.test(block) ? block : `<p>${block.replace(/\n/g, '<br/>')}</p>`)
    .join('\n');
}
