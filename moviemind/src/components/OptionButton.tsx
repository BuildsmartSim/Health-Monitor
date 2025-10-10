import type { ButtonHTMLAttributes } from 'react';
import { forwardRef } from 'react';
import clsx from 'clsx';

interface OptionButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  label: string;
  hotkey: 'A' | 'B';
  isActive?: boolean;
}

const OptionButton = forwardRef<HTMLButtonElement, OptionButtonProps>(
  ({ label, hotkey, isActive = false, className, ...rest }, ref) => (
    <button
      type="button"
      ref={ref}
      className={clsx(
        'w-full min-h-[56px] rounded-panel border border-border bg-surface px-4 py-5 text-left text-lg font-medium text-text shadow-sm transition-all duration-120 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent',
        'hover:border-accent hover:bg-[rgba(122,162,255,0.08)]',
        'disabled:pointer-events-none disabled:opacity-60',
        isActive && 'border-accent bg-[rgba(122,162,255,0.12)]',
        className
      )}
      data-hotkey={hotkey}
      {...rest}
    >
      <span className="block text-sm uppercase text-muted">{hotkey}</span>
      <span className="block leading-snug text-xl font-semibold">{label}</span>
    </button>
  )
);

OptionButton.displayName = 'OptionButton';

export default OptionButton;
