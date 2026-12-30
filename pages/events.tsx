import { Calendar } from 'lucide-react';
import { Layout } from '../components/Layout';
import { EventRow } from '../components/EventRow';
import { EVENTS, type CalendarEvent } from '../data/events';
import { useUpcoming } from '../lib/events';

const GROUPS: { kind: CalendarEvent['kind']; title: string }[] = [
  { kind: 'congress', title: 'International congresses' },
  { kind: 'conference', title: 'Weekend conferences' },
  { kind: 'session', title: 'Online seminars and lectures' },
];

export default function Events() {
  const events = useUpcoming(EVENTS);

  return (
    <Layout
      title="Events 2027"
      description="Psychotherapy congresses, conferences and online seminars in 2027, with links to the organisers' registration pages."
    >
      <div className="container-p py-10 sm:py-14">
        <div className="max-w-2xl">
          <div className="text-xs uppercase tracking-widest text-brand-gold">
            Calendar
          </div>
          <h1 className="mt-2 font-display text-4xl sm:text-5xl">
            Upcoming events
          </h1>
          <p className="mt-3 text-fg-muted">
            Events organised by professional organisations in the field; each
            entry names its organiser. Registration takes place on the
            organiser&apos;s website. Dates and details may change — please check
            the official page.
          </p>
        </div>

        {events.length === 0 && (
          <div className="mt-10 rounded-lg border border-brand-gold/20 bg-surface-muted p-8 text-center">
            <Calendar size={32} className="mx-auto text-brand-gold" />
            <p className="mt-3 text-fg-muted">No upcoming events are listed at the moment.</p>
          </div>
        )}

        {GROUPS.map(g => {
          const list = events.filter(e => e.kind === g.kind);
          if (!list.length) return null;
          return (
            <section key={g.kind} className="mt-10">
              <h2 className="font-display text-2xl text-brand-gold">{g.title}</h2>
              <div className="mt-4 space-y-3">
                {list.map(e => <EventRow key={e.id} event={e} />)}
              </div>
            </section>
          );
        })}
      </div>
    </Layout>
  );
}
