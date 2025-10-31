import type { Metadata, Viewport } from 'next';
import Link from 'next/link';
import { Bot, Image as ImageIcon, Settings, MessageSquarePlus } from 'lucide-react';

import './globals.css';
import { cn } from '@/lib/utils';
import { ThemeProvider } from '@/contexts/theme-provider';
import { ChatProvider } from '@/contexts/chat-provider';
import { Toaster } from '@/components/ui/toaster';
import {
  Sidebar,
  SidebarProvider,
  SidebarTrigger,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
} from '@/components/ui/sidebar';
import { ThemeToggle } from '@/components/theme-toggle';
import { ChatHistoryList } from '@/components/chat/chat-history-list';
import { Icons } from '@/components/icons';

export const metadata: Metadata = {
  title: 'Asterisk AI',
  description: 'An intelligent chatbot powered by the Gemini API.',
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: 'white' },
    { media: '(prefers-color-scheme: dark)', color: 'black' },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className={cn('font-body antialiased')}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <ChatProvider>
            <SidebarProvider>
              <Sidebar>
                <SidebarHeader>
                  <Link href="/" className="flex items-center gap-2 p-2">
                    <Icons.asterisk className="size-6" />
                    <span className="font-semibold text-lg">Asterisk AI</span>
                  </Link>
                </SidebarHeader>
                <SidebarContent>
                  <SidebarMenu>
                    <SidebarMenuItem>
                       <SidebarMenuButton href="/" tooltip="New Chat">
                        <MessageSquarePlus />
                        New Chat
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                    <SidebarMenuItem>
                      <SidebarMenuButton href="/image" tooltip="Image Generation">
                        <ImageIcon />
                        Image Generation
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  </SidebarMenu>
                  <ChatHistoryList />
                </SidebarContent>
                <SidebarFooter>
                   <SidebarMenu>
                     <SidebarMenuItem>
                        <ThemeToggle />
                     </SidebarMenuItem>
                   </SidebarMenu>
                   <div className="text-center text-xs text-muted-foreground p-4">
                    Developed by Azan Latif
                  </div>
                </SidebarFooter>
              </Sidebar>
              <SidebarInset>
                <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 md:hidden">
                  <SidebarTrigger asChild>
                    <button>
                       <Icons.asterisk className="size-6" />
                       <span className="sr-only">Toggle Menu</span>
                    </button>
                  </SidebarTrigger>
                   <h1 className="font-semibold text-lg">Asterisk AI</h1>
                </header>
                <main className="flex-1">{children}</main>
              </SidebarInset>
            </SidebarProvider>
            <Toaster />
          </ChatProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
