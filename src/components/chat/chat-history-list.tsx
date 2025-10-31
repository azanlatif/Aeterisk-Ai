'use client';

import { useChat } from '@/hooks/use-chat';
import { usePathname } from 'next/navigation';
import { MessageSquare, Trash2 } from 'lucide-react';
import Link from 'next/link';

import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubItem,
  SidebarMenuSubButton,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';

export function ChatHistoryList() {
  const { sessions, deleteSession } = useChat();
  const pathname = usePathname();

  if (sessions.length === 0) {
    return null;
  }

  return (
    <SidebarGroup>
      <SidebarGroupLabel>Chat History</SidebarGroupLabel>
      <SidebarMenu className="mt-2">
        {sessions.sort((a,b) => b.createdAt - a.createdAt).map(session => (
          <SidebarMenuItem key={session.id} className="relative group/item">
            <Link
              href={`/chat/${session.id}`}
              className={`flex items-center gap-2 p-2 rounded-md text-sm w-full truncate
                ${pathname === `/chat/${session.id}` ? 'bg-sidebar-accent text-sidebar-accent-foreground' : 'hover:bg-sidebar-accent'}
              `}
            >
              <MessageSquare className="size-4 shrink-0" />
              <span className="flex-1 truncate">{session.title}</span>
            </Link>
            <Button
                variant="ghost"
                size="icon"
                className="absolute right-1 top-1/2 -translate-y-1/2 h-6 w-6 opacity-0 group-hover/item:opacity-100"
                onClick={(e) => {
                    e.stopPropagation();
                    deleteSession(session.id);
                }}
            >
                <Trash2 className="size-4" />
                <span className="sr-only">Delete chat</span>
            </Button>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  );
}
