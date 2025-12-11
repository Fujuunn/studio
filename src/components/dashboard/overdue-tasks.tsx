import { tasks } from "@/lib/data";
import { formatDistanceToNow } from "date-fns";

export default function OverdueTasks() {
  const overdue = tasks
    .filter(t => t.status !== 'done' && new Date(t.dueDate) < new Date())
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());

  const priorityColor: Record<string, string> = {
    low: "bg-gray-400",
    medium: "bg-blue-500",
    high: "bg-yellow-500",
    urgent: "bg-red-500"
  }

  return (
    <div className="space-y-4">
      {overdue.length > 0 ? overdue.map(task => (
        <div key={task.id} className="flex items-center gap-4">
            <span className={`h-2 w-2 rounded-full ${priorityColor[task.priority] || 'bg-gray-400'}`}></span>
            <div className="flex-1">
                <p className="text-sm font-medium truncate">{task.title}</p>
                <p className="text-xs text-destructive">
                    Overdue by {formatDistanceToNow(new Date(task.dueDate))}
                </p>
            </div>
        </div>
      )) : (
        <p className="text-sm text-center text-muted-foreground">No overdue tasks. Great job!</p>
      )}
    </div>
  );
}
