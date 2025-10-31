'use client';

import { useChat } from '@/hooks/use-chat';
import { ChatInputForm } from '@/components/chat/chat-input-form';
import { ChatList } from '@/components/chat/chat-list';
import { EmptyScreen } from '@/components/chat/empty-screen';
import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function ChatPage({ params }: { params: { id: string } }) {
  const { messages, append, isLoading, activeSession } = useChat();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !activeSession) {
      router.replace('/');
    }
  }, [activeSession, isLoading, router]);

  if (!activeSession) {
    return <EmptyScreen />;
  }

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] md:h-screen">
      <ChatList messages={messages} isLoading={isLoading} />
      <div className="mt-auto px-4">
        <ChatInputForm
          onSubmit={async (value) => {
            await append({ role: 'user', content: value });
          }}
          isLoading={isLoading}
        />
      </div>
    </div>
  );
}
