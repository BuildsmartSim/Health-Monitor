import type { FC } from 'react';

interface AckLineProps {
  message: string | null;
}

const AckLine: FC<AckLineProps> = ({ message }) => {
  if (!message) {
    return <div className="h-6" aria-hidden="true" />;
  }

  return (
    <div className="h-6 text-sm text-muted" role="status" aria-live="polite">
      {message}
    </div>
  );
};

export default AckLine;
