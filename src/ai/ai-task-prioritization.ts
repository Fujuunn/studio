'use server';

/**
 * @fileOverview This file defines a Genkit flow for AI-powered task prioritization.
 *
 * The flow takes a list of tasks and their associated details as input, and uses an AI model
 * to reprioritize the tasks based on urgency and importance. It leverages the ai.definePrompt and
 * ai.defineFlow functions from Genkit.
 *
 * - prioritizeTasks - A function that handles the task prioritization process.
 * - PrioritizeTasksInput - The input type for the prioritizeTasks function.
 * - PrioritizeTasksOutput - The return type for the prioritizeTasks function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PrioritizeTasksInputSchema = z.object({
  tasks: z.array(
    z.object({
      id: z.string().describe('Unique identifier for the task'),
      title: z.string().describe('Title of the task'),
      description: z.string().describe('Detailed description of the task'),
      dueDate: z.string().optional().describe('The due date of the task (ISO format)'),
      priority: z.string().optional().describe('The current priority of the task'),
      assignedUsers: z.array(z.string()).optional().describe('Usernames of assigned users'),
    })
  ).describe('A list of tasks to prioritize'),
});

export type PrioritizeTasksInput = z.infer<typeof PrioritizeTasksInputSchema>;

const PrioritizeTasksOutputSchema = z.array(
  z.object({
    id: z.string().describe('Unique identifier for the task'),
    priority: z.number().describe('The new priority of the task, lower number means higher priority'),
    reason: z.string().describe('Explanation on why the task was prioritized this way')
  })
);

export type PrioritizeTasksOutput = z.infer<typeof PrioritizeTasksOutputSchema>;

export async function prioritizeTasks(input: PrioritizeTasksInput): Promise<PrioritizeTasksOutput> {
  return prioritizeTasksFlow(input);
}

const prioritizeTasksPrompt = ai.definePrompt({
  name: 'prioritizeTasksPrompt',
  input: {schema: PrioritizeTasksInputSchema},
  output: {schema: PrioritizeTasksOutputSchema},
  prompt: `You are an AI task prioritization expert. Given the following list of tasks, reprioritize them based on their urgency and importance.

Tasks:
{{#each tasks}}
  - ID: {{this.id}}
    Title: {{this.title}}
    Description: {{this.description}}
    DueDate: {{this.dueDate}}
    Priority: {{this.priority}}
    AssignedUsers: {{this.assignedUsers}}
{{/each}}

Prioritize tasks with earlier due dates and more assigned users higher. Respond with a JSON array of task objects, with each object containing the task's ID, a new numerical priority and a brief explanation on why each task was prioritized as such. Lower number means higher priority.

Output format: 
[{
  "id": "task1",
  "priority": 1,
  "reason": "Due date is soon and has multiple assigned users."
},{
  "id": "task2",
  "priority": 2,
  "reason": "No due date and only one assigned user."
}]
`,
});

const prioritizeTasksFlow = ai.defineFlow(
  {
    name: 'prioritizeTasksFlow',
    inputSchema: PrioritizeTasksInputSchema,
    outputSchema: PrioritizeTasksOutputSchema,
  },
  async input => {
    const {output} = await prioritizeTasksPrompt(input);
    return output!;
  }
);
