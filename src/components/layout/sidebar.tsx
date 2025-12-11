"use client";
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Workflow, Home, Calendar, Folder, Plus } from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarGroupAction,
} from '@/components/ui/sidebar';
import { Button } from '@/components/ui/button';
import { projects } from '@/lib/data';
import type { Project } from '@/lib/types';
import { ScrollArea } from '@/components/ui/scroll-area';

export default function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar collapsible="icon" className="group/sidebar">
      <SidebarHeader className="group-data-[collapsible=icon]:justify-center">
        <Link href="/dashboard" className="flex items-center gap-2">
            <Workflow className="w-8 h-8 text-primary shrink-0" />
            <h1 className="text-xl font-bold font-headline group-data-[collapsible=icon]:hidden">TaskFlow</h1>
        </Link>
      </SidebarHeader>
      <SidebarContent asChild>
        <ScrollArea>
        <SidebarGroup>
            <SidebarMenu>
            <SidebarMenuItem>
                <Link href="/dashboard" legacyBehavior passHref>
                <SidebarMenuButton isActive={pathname.startsWith('/dashboard')} tooltip="Dashboard">
                    <Home />
                    <span>Dashboard</span>
                </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
            <SidebarMenuItem>
                <Link href="/calendar" legacyBehavior passHref>
                    <SidebarMenuButton isActive={pathname.startsWith('/calendar')} tooltip="Calendar">
                        <Calendar />
                        <span>Calendar</span>
                    </SidebarMenuButton>
                </Link>
            </SidebarMenuItem>
            </SidebarMenu>
        </SidebarGroup>
        <SidebarGroup>
            <SidebarGroupLabel>Projects</SidebarGroupLabel>
            <SidebarGroupAction asChild>
                <Button variant="ghost" size="icon"><Plus className="size-4"/></Button>
            </SidebarGroupAction>
            <SidebarGroupContent>
                <SidebarMenu>
                {projects.map((project: Project) => (
                    <SidebarMenuItem key={project.id}>
                        <Link href={`/projects/${project.id}`} legacyBehavior passHref>
                            <SidebarMenuButton variant="ghost" size="sm" isActive={pathname.includes(`/projects/${project.id}`)} tooltip={project.name}>
                                <Folder style={{ color: project.color }} />
                                <span>{project.name}</span>
                            </SidebarMenuButton>
                        </Link>
                    </SidebarMenuItem>
                ))}
                </SidebarMenu>
            </SidebarGroupContent>
        </SidebarGroup>
        </ScrollArea>
      </SidebarContent>
      <SidebarFooter className="group-data-[collapsible=icon]:hidden">
        <Button variant="outline" className="w-full">
          <Plus className="mr-2"/>
          New Project
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
