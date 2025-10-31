'use client';

import * as React from 'react';
import { cn } from '@/lib/utils';
import type { Message } from '@/lib/types';
import { Icons } from '@/components/icons';
import { memo } from 'react';

const TypingEffect = memo(({ text }: { text: string }) => {
    const [displayedText, setDisplayedText] = React.useState('');
  
    React.useEffect(() => {
      if (text) {
        let i = 0;
        const intervalId = setInterval(() => {
          setDisplayedText(text.slice(0, i + 1));
          i++;
          if (i >= text.length) {
            clearInterval(intervalId);
          }
        }, 20); // Adjust typing speed here
        return () => clearInterval(intervalId);
      }
    }, [text]);
  
    return <p className="whitespace-pre-wrap">{displayedText}</p>;
  });
TypingEffect.displayName = 'TypingEffect';

export function ChatItem({ message }: { message: Message }) {
  const isAi = message.role === 'ai';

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
        {isAi ? <TypingEffect text={message.content} /> : <p>{message.content}</p>}
      </div>
      {!isAi && (
        <span className="flex-shrink-0">
          <Icons.user className="size-8 p-1.5 rounded-full border" />
        </span>
      )}
    </div>
  );
}
