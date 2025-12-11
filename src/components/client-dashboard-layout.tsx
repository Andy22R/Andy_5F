'use client';

import React from 'react';
import AuthGuard from '@/components/auth-guard';
import {
  Sidebar,
  SidebarProvider,
  SidebarInset,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from './ui/button';
import { UserNav } from './user-nav';
import { MainNav } from './main-nav';
import { Mountain } from 'lucide-react';

export function ClientDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <SidebarProvider>
        <div className="flex min-h-screen">
          <Sidebar>
            <SidebarContent>
              <SidebarHeader>
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="md:hidden">
                    <SidebarTrigger />
                  </Button>
                  <Mountain className="h-6 w-6 text-primary" />
                  <h1 className="text-lg font-semibold font-headline">CoopConnect</h1>
                </div>
              </SidebarHeader>
              <MainNav />
            </SidebarContent>
            <SidebarFooter>
              <UserNav />
            </SidebarFooter>
          </Sidebar>
          <div className="flex flex-col w-full">
            <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:hidden">
                <SidebarTrigger asChild>
                    <Button size="icon" variant="outline">
                        <Mountain className="h-6 w-6" />
                    </Button>
                </SidebarTrigger>
                <div className="flex-1">
                    <h1 className="text-lg font-semibold font-headline">CoopConnect</h1>
                </div>
            </header>
            <SidebarInset>
              <main className="flex-1 p-4 sm:p-6">{children}</main>
            </SidebarInset>
          </div>
        </div>
      </SidebarProvider>
    </AuthGuard>
  );
}
