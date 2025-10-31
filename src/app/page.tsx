'use client';

import { useChat } from '@/hooks/use-chat';
import { ChatInputForm } from '@/components/chat/chat-input-form';
import { ChatList } from '@/components/chat/chat-list';
import { EmptyScreen } from '@/components/chat/empty-screen';

export default function Home() {
  const { messages, append, isLoading } = useChat();

  return (
    <div className="flex flex-col h-[calc(100vh-3.5rem)] md:h-screen">
      {messages.length > 0 ? (
        <ChatList messages={messages} isLoading={isLoading} />
      ) : (
        <EmptyScreen />
      )}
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
