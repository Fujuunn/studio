import type { Task } from "@/lib/types";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { users } from "@/lib/data";
import { Clock, Paperclip } from "lucide-react";
import { format } from "date-fns";

export default function TaskCard({ task }: { task: Task }) {
    const assignees = users.filter(u => task.assigneeIds.includes(u.id));

    const priorityClasses: Record<string, string> = {
        low: "border-l-4 border-gray-400",
        medium: "border-l-4 border-blue-500",
        high: "border-l-4 border-yellow-500",
        urgent: "border-l-4 border-red-500",
    }

    return (
        <Card className={`cursor-pointer hover:shadow-lg hover:bg-muted/50 transition-shadow ${priorityClasses[task.priority]}`}>
            <CardHeader className="p-4 pb-2">
                <CardTitle className="text-base leading-snug">{task.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-4 pt-2 space-y-2">
                {task.tags.length > 0 && <div className="flex flex-wrap gap-1">
                    {task.tags.map(tag => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                    ))}
                </div>}
            </CardContent>
            <CardFooter className="flex justify-between p-4 pt-0">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <div className="flex -space-x-2">
                        {assignees.map(user => (
                            <Avatar key={user.id} className="w-6 h-6 border-2 border-card">
                                <AvatarImage src={user.avatarUrl} alt={user.name} data-ai-hint="person face" />
                                <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                            </Avatar>
                        ))}
                    </div>
                    {task.attachments.length > 0 && 
                        <div className="flex items-center gap-1">
                            <Paperclip className="w-3 h-3"/> {task.attachments.length}
                        </div>
                    }
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4"/>
                    <span>{format(new Date(task.dueDate), "MMM d")}</span>
                </div>
            </CardFooter>
        </Card>
    )
}
