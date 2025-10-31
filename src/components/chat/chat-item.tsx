'use client';

import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';
import { Icons } from '@/components/icons';
import { memo, useState, useEffect } from 'react';

const TypingEffect = memo(({ text, onAnimationComplete }: { text: string; onAnimationComplete: () => void }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    if (text) {
      let i = 0;
      const intervalId = setInterval(() => {
        setDisplayedText(text.slice(0, i + 1));
        i++;
        if (i >= text.length) {
          clearInterval(intervalId);
          onAnimationComplete();
        }
      }, 20);
      return () => clearInterval(intervalId);
    }
  }, [text, onAnimationComplete]);

  return <p className="whitespace-pre-wrap">{displayedText}</p>;
});
TypingEffect.displayName = 'TypingEffect';

export function ChatItem({ message, isLast, isLoading }: { message: Message; isLast: boolean; isLoading: boolean; }) {
  const isAi = message.role === 'ai';
  // Typing animation is only for the last AI message when loading.
  const [isTyping, setIsTyping] = useState(() => isAi && isLast && isLoading);

  useEffect(() => {
    // Only start typing if it's the last AI message and we are in a loading state.
    if (isAi && isLast && isLoading) {
      setIsTyping(true);
    } else if (!isLoading) {
      // If loading is finished, stop typing.
      setIsTyping(false);
    }
  }, [isAi, isLast, isLoading]);

  const handleAnimationComplete = () => {
    setIsTyping(false);
  };
  
  return (
    <div className={cn('flex items-start gap-4', isAi ? 'justify-start' : 'justify-end')}>
      {isAi && (
        <span className="flex-shrink-0">
          <Icons.asterisk className="size-8 p-1.5 rounded-full bg-primary text-primary-foreground" />
        </span>
      )}
      <div
        className={cn(
          'max-w-xl rounded-lg px-4 py-2 text-sm',
          isAi
            ? 'bg-card text-card-foreground shadow'
            : 'bg-primary text-primary-foreground'
        )}
      >
        {isTyping ? (
          <TypingEffect text={message.content} onAnimationComplete={handleAnimationComplete} />
        ) : (
          <p className="whitespace-pre-wrap">{message.content}</p>
        )}
      </div>
      {!isAi && (
        <span className="flex-shrink-0">
          <Icons.user className="size-8 p-1.5 rounded-full border" />
        </span>
      )}
    </div>
  );
}