import { ExternalLink, MapPin } from 'lucide-react';
import type { CalendarEvent } from '../data/events';
import { dateParts, dateRange } from '../lib/events';

export function EventRow({ event }: { event: CalendarEvent }) {
  const d = dateParts(event.starts_at);
  const href = event.register_url || event.source_url;
  const label = event.link_label || (event.register_url ? 'Register' : 'Details');

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group block rounded-xl border border-brand-gold/20
                 bg-surface-muted p-5 transition hover:border-brand-gold/60
                 hover:shadow-glow"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex items-start gap-4">
          {/* Дата-плашка */}
          <div className="w-16 shrink-0 rounded-lg border border-brand-gold/30
                          bg-surface py-2 text-center">
            <div className="text-[10px] uppercase tracking-widest text-brand-gold">
              {d.month.slice(0, 3)}
            </div>
            <div className="font-display text-2xl leading-none">{d.day}</div>
            <div className="text-[10px] text-fg-muted">{d.year}</div>
          </div>

          <div className="min-w-0">
            <h3 className="break-words font-display text-lg leading-snug group-hover:text-brand-gold">
              {event.title}
            </h3>
            <div className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-fg-muted">
              <span>{dateRange(event.starts_at, event.ends_at)}</span>
              {event.time_label && <span>{event.time_label}</span>}
              {event.location && (
                <span className="inline-flex items-center gap-1">
                  <MapPin size={11} /> {event.location}
                </span>
              )}
            </div>
            <div className="mt-1 text-xs text-fg-muted">
              Organised by {event.organiser}
            </div>
            {event.description && (
              <p className="mt-2 text-sm text-fg-muted">{event.description}</p>
            )}
            {event.note && (
              <p className="mt-2 text-xs text-brand-gold">{event.note}</p>
            )}
          </div>
        </div>

        <div className="shrink-0 self-start text-xs uppercase tracking-widest text-brand-gold">
          <span className="inline-flex items-center gap-1">
            {label} <ExternalLink size={11} />
          </span>
        </div>
      </div>
    </a>
  );
}
