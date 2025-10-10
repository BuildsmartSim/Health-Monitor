import type { FC } from 'react';
import MovieCard from '../components/MovieCard';
import type { FeedbackAction, RevealItem } from '../lib/types';

interface RevealProps {
  items: RevealItem[];
  onCardAction: (item: RevealItem, action: FeedbackAction) => Promise<void>;
  onMore: () => Promise<void>;
  onRefine: () => Promise<void>;
  isRefreshing: boolean;
  note?: string | null;
}

const Reveal: FC<RevealProps> = ({ items, onCardAction, onMore, onRefine, isRefreshing, note }) => {
  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col gap-8 px-4 py-10">
      <header className="flex flex-col gap-3">
        <h1 className="text-3xl font-semibold text-text">Results ready. Here are three good fits.</h1>
        {note ? <p className="text-sm text-muted">{note}</p> : null}
      </header>
      <section className="grid gap-6 md:grid-cols-3">
        {items.map((item) => (
          <MovieCard key={item.id} item={item} onAction={onCardAction} />
        ))}
      </section>
      <div className="flex flex-wrap gap-3">
        <button
          type="button"
          onClick={onMore}
          disabled={isRefreshing}
          className="rounded-full border border-border px-5 py-2 text-sm font-medium text-text transition duration-120 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
        >
          Show another set
        </button>
        <button
          type="button"
          onClick={onRefine}
          disabled={isRefreshing}
          className="rounded-full border border-accent px-5 py-2 text-sm font-medium text-accent transition duration-120 hover:bg-[rgba(122,162,255,0.1)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
        >
          Refine
        </button>
      </div>
    </main>
  );
};

export default Reveal;
