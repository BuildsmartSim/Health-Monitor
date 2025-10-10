import type { FC } from 'react';
import { useEffect, useMemo, useRef, useState } from 'react';
import OptionButton from '../components/OptionButton';
import ProgressBar from '../components/ProgressBar';
import AckLine from '../components/AckLine';
import { describePrompt, extractVariant } from '../store/session';
import type { Choice, SessionProgress, SlotPrompt } from '../lib/types';

interface TestRunnerProps {
  slot: SlotPrompt;
  progress: SessionProgress;
  onAnswer: (choice: Choice) => void;
  onExit: () => void;
  acknowledgement: string | null;
  isProcessing: boolean;
}

const TestRunner: FC<TestRunnerProps> = ({
  slot,
  progress,
  onAnswer,
  onExit,
  acknowledgement,
  isProcessing
}) => {
  const [armedChoice, setArmedChoice] = useState<Choice>('A');
  const optionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const variant = useMemo(() => extractVariant(slot), [slot]);

  useEffect(() => {
    setArmedChoice('A');
    const button = optionRefs.current[0];
    button?.focus();
  }, [slot]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (isProcessing) {
        return;
      }
      const key = event.key.toLowerCase();
      if (key === 'a') {
        event.preventDefault();
        setArmedChoice('A');
        optionRefs.current[0]?.focus();
        onAnswer('A');
        return;
      }
      if (key === 'b') {
        event.preventDefault();
        setArmedChoice('B');
        optionRefs.current[1]?.focus();
        onAnswer('B');
        return;
      }
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        setArmedChoice('A');
        optionRefs.current[0]?.focus();
        return;
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        setArmedChoice('B');
        optionRefs.current[1]?.focus();
        return;
      }
      if (event.key === 'Enter') {
        event.preventDefault();
        onAnswer(armedChoice);
        return;
      }
      if (event.key === 'Escape') {
        event.preventDefault();
        const shouldExit = window.confirm('Exit the 7-card read? Progress will reset.');
        if (shouldExit) {
          onExit();
        }
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [armedChoice, isProcessing, onAnswer, onExit]);

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col gap-6 px-4 py-10">
      <div className="sr-only" aria-live="polite">
        {describePrompt(slot)}
      </div>
      <header className="flex flex-col gap-3">
        <div className="flex items-center justify-between text-sm uppercase text-muted">
          <span>{slot.slot > 0 ? `Card ${slot.slot} of 7` : 'Tie-breaker'}</span>
          <span>
            {progress.answered}/{progress.total}
          </span>
        </div>
        <ProgressBar value={progress.answered} max={progress.total} />
      </header>
      <section className="flex flex-col gap-6 rounded-panel border border-border bg-surface p-6 shadow-sm">
        <h2 className="text-2xl font-semibold text-text">{variant.prompt}</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {variant.options.map((option, index) => {
            const choice: Choice = index === 0 ? 'A' : 'B';
            return (
              <OptionButton
                key={choice}
                hotkey={choice}
                label={option}
                onClick={() => onAnswer(choice)}
                disabled={isProcessing}
                isActive={armedChoice === choice}
                ref={(element) => {
                  optionRefs.current[index] = element;
                }}
              />
            );
          })}
        </div>
        <AckLine message={acknowledgement} />
      </section>
      <button
        type="button"
        onClick={() => {
          const shouldExit = window.confirm('Exit the 7-card read? Progress will reset.');
          if (shouldExit) {
            onExit();
          }
        }}
        className="self-center rounded-full border border-border px-6 py-2 text-sm text-muted transition duration-120 hover:border-accent hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
      >
        Exit
      </button>
    </main>
  );
};

export default TestRunner;
