import type { FC } from 'react';

interface ProgressBarProps {
  value: number;
  max: number;
}

const ProgressBar: FC<ProgressBarProps> = ({ value, max }) => {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <div className="w-full h-[3px] bg-border rounded-full overflow-hidden" aria-hidden="true">
      <div
        className="h-full bg-accent transition-[width] duration-180 ease-out"
        style={{ width: `${percentage}%` }}
      />
    </div>
  );
};

export default ProgressBar;
