"use client";
import * as React from "react";
import { Calendar } from "@/components/ui/calendar";
import { tasks } from "@/lib/data";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { format } from "date-fns";
import TaskCard from "@/components/tasks/task-card";
import { ScrollArea } from "@/components/ui/scroll-area";

export default function CalendarPage() {
    const [date, setDate] = React.useState<Date | undefined>(new Date());

    const tasksOnSelectedDay = React.useMemo(() => date
        ? tasks.filter(
            (task) => format(new Date(task.dueDate), "yyyy-MM-dd") === format(date, "yyyy-MM-dd")
        )
        : [], [date]);
    
    const daysWithTasks = React.useMemo(() => {
        return tasks.map(task => new Date(task.dueDate));
    }, []);

    return (
        <div className="space-y-6 h-full flex flex-col">
            <h1 className="text-3xl font-bold font-headline">Calendar</h1>
            <div className="grid gap-6 md:grid-cols-2 flex-1 min-h-0">
                <Card>
                    <CardContent className="p-0">
                        <Calendar
                            mode="single"
                            selected={date}
                            onSelect={setDate}
                            className="p-4"
                            modifiers={{
                                hasTask: daysWithTasks,
                            }}
                            components={{
                                DayContent: (props) => {
                                    const hasTask = daysWithTasks.some(d => format(d, 'yyyy-MM-dd') === format(props.date, 'yyyy-MM-dd'));
                                    return (
                                        <div className="relative h-full w-full flex items-center justify-center">
                                            {props.date.getDate()}
                                            {hasTask && <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-primary" />}
                                        </div>
                                    )
                                }
                            }}
                        />
                    </CardContent>
                </Card>
                <Card className="flex flex-col">
                    <CardHeader>
                        <CardTitle>
                            Tasks for {date ? format(date, "MMMM d, yyyy") : "..."}
                        </CardTitle>
                        <CardDescription>
                            {tasksOnSelectedDay.length} task(s) scheduled.
                        </CardDescription>
                    </CardHeader>
                    <CardContent className="space-y-4 flex-1 min-h-0">
                        <ScrollArea className="h-full">
                          <div className="pr-4 space-y-4">
                            {tasksOnSelectedDay.length > 0 ? (
                                tasksOnSelectedDay.map(task => <TaskCard key={task.id} task={task} />)
                            ) : (
                                <div className="flex items-center justify-center h-full">
                                <p className="text-sm text-center text-muted-foreground">No tasks for this day.</p>
                                </div>
                            )}
                          </div>
                        </ScrollArea>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
