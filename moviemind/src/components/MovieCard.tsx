import type { FC } from 'react';
import { useState } from 'react';
import type { FeedbackAction, RevealItem } from '../lib/types';
import PlaceholderPoster from './PlaceholderPoster';

interface MovieCardProps {
  item: RevealItem;
  onAction: (item: RevealItem, action: FeedbackAction) => Promise<void> | void;
}

const actionLabels: Record<FeedbackAction, string> = {
  seen: 'Seen',
  'not_for_me': 'Not for me',
  save: 'Save'
};

const MovieCard: FC<MovieCardProps> = ({ item, onAction }) => {
  const [pending, setPending] = useState<FeedbackAction | null>(null);

  const handleAction = async (action: FeedbackAction) => {
    try {
      setPending(action);
      await onAction(item, action);
    } finally {
      setPending(null);
    }
  };

  return (
    <article
      className="flex w-full flex-col gap-4 rounded-panel border border-border bg-surface p-5 shadow-sm transition duration-300"
      aria-label={`${item.label} recommendation`}
    >
      <div className="flex items-start justify-between text-sm uppercase text-muted">
        <span>{item.label}</span>
        <span className="text-xs">Score {(item.final_score * 100).toFixed(0)}%</span>
      </div>
      <div className="flex gap-4">
        <div className="w-28 flex-shrink-0">
          {item.poster_url ? (
            <img
              src={item.poster_url}
              alt={`${item.title} poster`}
              className="aspect-[2/3] w-full rounded-[12px] border border-border object-cover"
            />
          ) : (
            <PlaceholderPoster alt={`${item.title} poster placeholder`} />
          )}
        </div>
        <div className="flex flex-1 flex-col gap-2">
          <div>
            <h3 className="text-xl font-semibold text-text">
              {item.title} <span className="text-muted">({item.year})</span>
            </h3>
            <p className="text-sm text-muted">{item.tagline}</p>
          </div>
          <p className="text-sm leading-snug text-text">{item.rationale}</p>
          <div className="flex flex-wrap gap-2 text-xs uppercase text-muted">
            {item.runtime_min ? <span className="rounded-full border border-border px-2 py-1">{item.runtime_min} min</span> : null}
            {item.primary_genre ? (
              <span className="rounded-full border border-border px-2 py-1">{item.primary_genre}</span>
            ) : null}
            {item.content_flags?.has_sensitive ? (
              <span className="rounded-full border border-error/40 bg-error/10 px-2 py-1 text-error">Sensitive content</span>
            ) : null}
          </div>
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {(Object.keys(actionLabels) as FeedbackAction[]).map((action) => (
          <button
            key={action}
            type="button"
            className="rounded-full border border-border px-4 py-2 text-sm font-medium text-text transition duration-120 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
            onClick={() => handleAction(action)}
            disabled={pending !== null}
          >
            {pending === action ? 'Working…' : actionLabels[action]}
          </button>
        ))}
      </div>
    </article>
  );
};

export default MovieCard;
