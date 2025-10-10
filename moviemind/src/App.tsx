import { useCallback, useEffect, useMemo, useState } from 'react';
import Entry from './pages/Entry';
import TestRunner from './pages/TestRunner';
import Reveal from './pages/Reveal';
import { halfwayLine, resultsReadyLine } from './lib/questionBank';
import {
  answerCard,
  requestMore,
  revealMovies,
  sendFeedback,
  startSession
} from './lib/api';
import type {
  Choice,
  FeedbackAction,
  RevealItem,
  SessionProgress,
  SlotPrompt
} from './lib/types';
import { createAcknowledgementCycler } from './store/session';

const initialProgress: SessionProgress = { answered: 0, total: 7 };

type View = 'entry' | 'test' | 'reveal';

const App = () => {
  const [view, setView] = useState<View>('entry');
  const [sessionId, setSessionId] = useState<string | null>(null);
  const [currentSlot, setCurrentSlot] = useState<SlotPrompt | null>(null);
  const [progress, setProgress] = useState<SessionProgress>(initialProgress);
  const [acknowledgement, setAcknowledgement] = useState<string | null>(null);
  const [isStarting, setIsStarting] = useState(false);
  const [isProcessingAnswer, setIsProcessingAnswer] = useState(false);
  const [cardStartMs, setCardStartMs] = useState<number>(performance.now());
  const [items, setItems] = useState<RevealItem[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const ackCycler = useMemo(() => createAcknowledgementCycler(), []);

  useEffect(() => {
    if (!currentSlot) {
      return;
    }
    setCardStartMs(performance.now());
  }, [currentSlot]);

  const reset = useCallback(() => {
    setView('entry');
    setSessionId(null);
    setCurrentSlot(null);
    setProgress(initialProgress);
    setAcknowledgement(null);
    setItems([]);
    setNote(null);
    setIsProcessingAnswer(false);
    setIsRefreshing(false);
  }, []);

  const handleStart = useCallback(async () => {
    try {
      setIsStarting(true);
      const data = await startSession();
      setSessionId(data.session_id);
      setProgress({ answered: 0, total: 7 });
      const firstSlot = data.slots[0];
      if (!firstSlot) {
        throw new Error('No prompts returned by the server.');
      }
      setCurrentSlot(firstSlot);
      setAcknowledgement(null);
      setView('test');
    } catch (error) {
      console.error(error);
      alert('Unable to start the session. Please try again.');
    } finally {
      setIsStarting(false);
    }
  }, []);

  const computeAckMessage = useCallback((base: string, answered: number) => {
    if (answered === 4) {
      return `${base} ${halfwayLine}`;
    }
    if (answered === 7) {
      return `${base} ${resultsReadyLine}`;
    }
    return base;
  }, []);

  const handleAnswer = useCallback(
    async (choice: Choice) => {
      if (!sessionId || !currentSlot || isProcessingAnswer) {
        return;
      }

      setIsProcessingAnswer(true);
      try {
        const response = await answerCard({
          session_id: sessionId,
          slot: currentSlot.slot,
          choice,
          response_ms: Math.max(0, Math.round(performance.now() - cardStartMs))
        });
        setProgress(response.progress);
        const ack = ackCycler();
        setAcknowledgement(computeAckMessage(ack, response.progress.answered));

        if (response.status === 'reveal') {
          setCurrentSlot(null);
          const reveal = await revealMovies(sessionId);
          setItems(reveal.items);
          setNote(reveal.notes?.filtered ? 'Some titles were filtered based on your profile.' : null);
          setView('reveal');
        } else if (response.next) {
          setCurrentSlot(response.next);
        }
      } catch (error) {
        console.error(error);
        alert('Something went wrong. Please try again.');
      } finally {
        setIsProcessingAnswer(false);
      }
    },
    [ackCycler, cardStartMs, computeAckMessage, currentSlot, isProcessingAnswer, sessionId]
  );

  const handleCardAction = useCallback(
    async (item: RevealItem, action: FeedbackAction) => {
      if (!sessionId) {
        return;
      }
      try {
        const response = await sendFeedback({
          session_id: sessionId,
          item_id: item.id,
          action
        });
        if (response.replaced) {
          setItems((prev) => prev.map((entry) => (entry.id === item.id ? response.replaced! : entry)));
        }
      } catch (error) {
        console.error(error);
        alert('Feedback did not send. Please try again.');
      }
    },
    [sessionId]
  );

  const handleMore = useCallback(async () => {
    if (!sessionId) {
      return;
    }
    setIsRefreshing(true);
    try {
      const response = await requestMore({ session_id: sessionId, mode: 'reshuffle' });
      setItems(response.items);
      setNote(null);
    } catch (error) {
      console.error(error);
      alert('Unable to fetch another set right now.');
    } finally {
      setIsRefreshing(false);
    }
  }, [sessionId]);

  const handleRefine = useCallback(async () => {
    if (!sessionId) {
      return;
    }
    setIsRefreshing(true);
    try {
      const response = await requestMore({ session_id: sessionId, mode: 'refine' });
      setItems(response.items);
      setNote(null);
    } catch (error) {
      console.error(error);
      alert('Unable to refine right now.');
    } finally {
      setIsRefreshing(false);
    }
  }, [sessionId]);

  if (view === 'entry') {
    return <Entry onStart={handleStart} isLoading={isStarting} />;
  }

  if (view === 'test' && currentSlot) {
    return (
      <TestRunner
        slot={currentSlot}
        progress={progress}
        onAnswer={handleAnswer}
        onExit={reset}
        acknowledgement={acknowledgement}
        isProcessing={isProcessingAnswer}
      />
    );
  }

  if (view === 'reveal') {
    return (
      <Reveal
        items={items}
        onCardAction={handleCardAction}
        onMore={handleMore}
        onRefine={handleRefine}
        isRefreshing={isRefreshing}
        note={note}
      />
    );
  }

  return null;
};

export default App;
