import { tasks } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { formatDistanceToNow } from "date-fns";
import { projects } from "@/lib/data";

export default function UpcomingTasks() {
  const upcoming = tasks
    .filter(t => t.status !== 'done' && new Date(t.dueDate) >= new Date())
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  const priorityColor: Record<string, string> = {
    low: "bg-gray-400",
    medium: "bg-blue-500",
    high: "bg-yellow-500",
    urgent: "bg-red-500"
  }

  return (
    <div className="space-y-4">
      {upcoming.length > 0 ? upcoming.map(task => {
        const project = projects.find(p => p.id === task.projectId);
        return (
        <div key={task.id} className="flex items-center gap-4">
            <span className={`h-2 w-2 rounded-full ${priorityColor[task.priority] || 'bg-gray-400'}`}></span>
            <div className="flex-1">
                <p className="text-sm font-medium truncate">{task.title}</p>
                <p className="text-xs text-muted-foreground">
                    Due {formatDistanceToNow(new Date(task.dueDate), { addSuffix: true })}
                </p>
            </div>
            {project && <Badge variant="secondary" style={{ border: `1px solid ${project.color}` }}>{project.name}</Badge>}
        </div>
      )}) : (
        <p className="text-sm text-center text-muted-foreground">No upcoming tasks. You're all caught up!</p>
      )}
    </div>
  );
}
