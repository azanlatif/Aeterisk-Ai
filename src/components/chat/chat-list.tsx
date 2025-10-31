'use client';

import { useEffect, useRef } from 'react';
import type { Message } from '@/lib/types';
import { ChatItem } from './chat-item';
import { Skeleton } from '../ui/skeleton';

interface ChatListProps {
  messages: Message[];
  isLoading: boolean;
}

export function ChatList({ messages, isLoading }: ChatListProps) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isLoading]);

  if (!messages.length && !isLoading) {
    return null;
  }

  return (
    <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-4">
      {messages.map((message, index) => (
        <ChatItem 
            key={index} 
            message={message} 
            isLast={index === messages.length - 1}
            isLoading={isLoading}
        />
      ))}
      {isLoading && messages[messages.length-1]?.role === 'user' && (
        <div className="flex items-start space-x-3">
            <Skeleton className="h-8 w-8 rounded-full" />
            <div className="space-y-2">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-4 w-48" />
            </div>
        </div>
      )}
    </div>
  );
}
