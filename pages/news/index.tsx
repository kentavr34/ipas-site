import Link from 'next/link';
import { format } from 'date-fns';
import { Layout } from '../../components/Layout';
import { NEWS } from '../../data/news';

export default function NewsList() {
  return (
    <Layout
      title="News"
      description="Announcements and publications from the International Psychotherapy Association."
    >
      <div className="container-p py-10 sm:py-14">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-brand-gold">
            Blog
          </div>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">News & publications</h1>
          <p className="mt-3 text-fg-muted">
            Announcements, articles and reflections from IPAS faculty and
            community members.
          </p>
        </div>

        <div className="mt-10 space-y-4">
          {NEWS.map(p => (
            <Link
              key={p.slug}
              href={`/news/${p.slug}`}
              className="card group block"
            >
              <div className="text-[10px] uppercase tracking-widest text-brand-gold">
                {p.published_at && format(new Date(p.published_at), 'd MMMM yyyy')}
              </div>
              <h2 className="mt-2 font-display text-2xl group-hover:text-brand-gold">
                {p.title}
              </h2>
              <p className="mt-2 text-sm text-fg-muted">{p.excerpt}</p>
            </Link>
          ))}
        </div>
      </div>
    </Layout>
  );
}
