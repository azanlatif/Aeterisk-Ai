'use client';

import { createContext, useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useToast } from '@/hooks/use-toast';
import { generateAiResponse } from '@/ai/flows/generate-ai-response';
import type { Message, ChatSession } from '@/lib/types';

const LS_CHAT_SESSIONS_KEY = 'chatSessions';

interface ChatContextType {
  sessions: ChatSession[];
  activeSession: ChatSession | null;
  messages: Message[];
  append: (message: Message) => Promise<void>;
  isLoading: boolean;
  clear: () => void;
  deleteSession: (sessionId: string) => void;
}

export const ChatContext = createContext<ChatContextType | undefined>(undefined);

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedSessions = localStorage.getItem(LS_CHAT_SESSIONS_KEY);
      if (storedSessions) {
        const parsedSessions = JSON.parse(storedSessions);
        setSessions(parsedSessions);
      }
    } catch (error) {
      console.error('Failed to load chat sessions from local storage', error);
    }
  }, []);

  useEffect(() => {
    try {
      if (sessions.length > 0) {
        localStorage.setItem(LS_CHAT_SESSIONS_KEY, JSON.stringify(sessions));
      } else {
        localStorage.removeItem(LS_CHAT_SESSIONS_KEY);
      }
    } catch (error) {
      console.error('Failed to save chat sessions to local storage', error);
    }
  }, [sessions]);
  
  useEffect(() => {
    const match = pathname.match(/\/chat\/(.+)/);
    const id = match ? match[1] : null;
    setActiveSessionId(id);
  }, [pathname]);

  const activeSession = useMemo(() => {
    return sessions.find(s => s.id === activeSessionId) ?? null;
  }, [sessions, activeSessionId]);

  const messages = useMemo(() => activeSession?.messages ?? [], [activeSession]);

  const updateSession = useCallback((sessionId: string, updater: (session: ChatSession) => ChatSession) => {
    setSessions(prev =>
      prev.map(s => (s.id === sessionId ? updater(s) : s))
    );
  }, []);

  const append = useCallback(async (message: Message) => {
    if (isLoading) return;
    setIsLoading(true);
    
    let currentSessionId = activeSessionId;

    // Create a new session if one doesn't exist
    if (!currentSessionId) {
      const newSession: ChatSession = {
        id: Date.now().toString(),
        title: message.content.substring(0, 30),
        messages: [message],
        createdAt: Date.now(),
      };
      setSessions(prev => [...prev, newSession]);
      currentSessionId = newSession.id;
      // Navigate to the new chat page, which will set the activeSessionId
      router.push(`/chat/${currentSessionId}`);
    } else {
      // Add user message to the existing session
       updateSession(currentSessionId, (session) => ({
        ...session,
        messages: [...session.messages, message],
      }));
    }
    
    try {
      const aiResponse = await generateAiResponse({ prompt: message.content });
      const aiMessage: Message = { role: 'ai', content: aiResponse.response };
      
      // Add AI response and update title if it's the first response
      updateSession(currentSessionId, (session) => {
        const newMessages = [...session.messages, aiMessage];
        const newTitle = newMessages.length > 1 ? session.title : message.content.substring(0, 30);
        return { ...session, messages: newMessages, title: newTitle };
      });

    } catch (error) {
      console.error('Error generating AI response:', error);
      toast({
        title: 'Error',
        description: 'Failed to get a response from the AI. Please try again.',
        variant: 'destructive',
      });
      // Rollback user message on error
      updateSession(currentSessionId, (session) => ({
        ...session,
        messages: session.messages.slice(0, -1),
      }));
    } finally {
      setIsLoading(false);
    }
  }, [activeSessionId, isLoading, router, toast, updateSession]);

  const clear = useCallback(() => {
    setSessions([]);
    setActiveSessionId(null);
    router.push('/');
  }, [router]);
  
  const deleteSession = useCallback((sessionId: string) => {
    setSessions(prev => prev.filter(s => s.id !== sessionId));
    if (activeSessionId === sessionId) {
      router.push('/');
    }
  }, [activeSessionId, router]);

  const contextValue = {
    sessions,
    activeSession,
    messages,
    append,
    isLoading,
    clear,
    deleteSession,
  };

  return <ChatContext.Provider value={contextValue}>{children}</ChatContext.Provider>;
}