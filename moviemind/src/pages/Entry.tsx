import type { FC } from 'react';

interface EntryProps {
  onStart: () => void;
  isLoading: boolean;
}

const Entry: FC<EntryProps> = ({ onStart, isLoading }) => {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col items-center justify-center gap-8 px-4 text-center">
      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-semibold text-text">MovieMind – 7-Card Read</h1>
        <p className="text-lg text-muted">Answer 7 quick cards. We’ll match your vibe.</p>
      </div>
      <button
        type="button"
        onClick={onStart}
        disabled={isLoading}
        className="rounded-full border border-accent bg-accent px-8 py-4 text-lg font-semibold text-bg transition duration-120 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60"
      >
        {isLoading ? 'Starting…' : 'Start'}
      </button>
    </main>
  );
};

export default Entry;
