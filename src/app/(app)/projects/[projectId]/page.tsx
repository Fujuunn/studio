import { users, projects, tasks } from "@/lib/data";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Plus, Bot, ChevronDown, Filter, Columns } from "lucide-react";
import TaskCard from "@/components/tasks/task-card";
import { Badge } from "@/components/ui/badge";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Task } from "@/lib/types";

export default function ProjectPage({ params }: { params: { projectId: string } }) {
  const project = projects.find(p => p.id === params.projectId);
  if (!project) {
    return (
        <div className="flex items-center justify-center h-full">
            <p>Project not found.</p>
        </div>
    );
  }

  const projectTasks = tasks.filter(t => t.projectId === project.id);
  const projectMembers = users.filter(u => project.memberIds.includes(u.id));

  const columns: { title: Task['status'], tasks: Task[] }[] = [
    { title: 'backlog', tasks: projectTasks.filter(t => t.status === 'backlog') },
    { title: 'todo', tasks: projectTasks.filter(t => t.status === 'todo') },
    { title: 'in-progress', tasks: projectTasks.filter(t => t.status === 'in-progress') },
    { title: 'done', tasks: projectTasks.filter(t => t.status === 'done') },
  ];

  return (
    <div className="flex flex-col h-full">
      <div className="flex flex-col gap-4 items-start justify-between mb-6 md:flex-row md:items-center">
        <div>
          <h1 className="text-3xl font-bold font-headline">{project.name}</h1>
          <div className="flex items-center mt-2 -space-x-2">
            {projectMembers.map(member => (
              <Avatar key={member.id} className="border-2 border-background">
                <AvatarImage src={member.avatarUrl} alt={member.name} data-ai-hint="person face" />
                <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
              </Avatar>
            ))}
             <Button variant="ghost" size="icon" className="w-8 h-8 ml-2 border-2 border-dashed rounded-full border-muted-foreground">
                <Plus className="w-4 h-4 text-muted-foreground"/>
             </Button>
          </div>
        </div>
        <div className="flex items-center gap-2">
            <Button variant="outline">
                <Bot className="w-4 h-4 mr-2" />
                AI Reprioritize
            </Button>
            <Button>
                <Plus className="w-4 h-4 mr-2" />
                New Task
            </Button>
        </div>
      </div>
      
      <div className="flex items-center gap-4 mb-4">
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                    <Filter className="w-4 h-4" />
                    <span>Filter</span>
                    <ChevronDown className="w-4 h-4" />
                </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
                <DropdownMenuItem>Priority</DropdownMenuItem>
                <DropdownMenuItem>Assignee</DropdownMenuItem>
                <DropdownMenuItem>Tags</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="outline" className="flex items-center gap-2">
                    <Columns className="w-4 h-4" />
                    <span>View</span>
                    <ChevronDown className="w-4 h-4" />
                </Button>
            </DropdownMenuTrigger>
             <DropdownMenuContent>
                <DropdownMenuItem>Board</DropdownMenuItem>
                <DropdownMenuItem>List</DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="flex-1 min-h-0 overflow-x-auto">
        <div className="inline-grid grid-cols-4 gap-6 min-w-max">
            {columns.map(column => (
            <div key={column.title} className="w-[300px]">
                <h2 className="mb-4 font-semibold capitalize text-md">
                    {column.title.replace('-', ' ')} <Badge variant="secondary" className="ml-2">{column.tasks.length}</Badge>
                </h2>
                <div className="space-y-4">
                    {column.tasks.map(task => (
                        <TaskCard key={task.id} task={task} />
                    ))}
                    <Button variant="ghost" className="w-full">
                        <Plus className="w-4 h-4 mr-2" /> Add task
                    </Button>
                </div>
            </div>
            ))}
        </div>
      </div>
    </div>
  );
}
