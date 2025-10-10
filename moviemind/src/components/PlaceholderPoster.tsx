import type { FC } from 'react';

interface PlaceholderPosterProps {
  alt: string;
}

const PlaceholderPoster: FC<PlaceholderPosterProps> = ({ alt }) => (
  <div className="flex aspect-[2/3] w-full items-center justify-center rounded-[12px] border border-border bg-surface text-muted">
    <span className="text-xs uppercase tracking-[0.2em]">No Poster</span>
    <span className="sr-only">{alt}</span>
  </div>
);

export default PlaceholderPoster;
