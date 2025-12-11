import type { User, Project, Task } from './types';

export const users: User[] = [
  { id: 'user-1', name: 'Alice', email: 'alice@example.com', avatarUrl: 'https://picsum.photos/seed/user-1/100/100' },
  { id: 'user-2', name: 'Bob', email: 'bob@example.com', avatarUrl: 'https://picsum.photos/seed/user-2/100/100' },
  { id: 'user-3', name: 'Charlie', email: 'charlie@example.com', avatarUrl: 'https://picsum.photos/seed/user-3/100/100' },
];

export const projects: Project[] = [
  { id: 'proj-1', name: 'Website Redesign', color: '#FF6B6B', ownerId: 'user-1', memberIds: ['user-1', 'user-2'] },
  { id: 'proj-2', name: 'Mobile App Launch', color: '#4D96FF', ownerId: 'user-2', memberIds: ['user-1', 'user-2', 'user-3'] },
  { id: 'proj-3', name: 'Marketing Campaign', color: '#6BCB77', ownerId: 'user-1', memberIds: ['user-1', 'user-3'] },
];

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(tomorrow.getDate() + 1);
const yesterday = new Date(today);
yesterday.setDate(yesterday.getDate() - 1);
const twoDaysAgo = new Date(today);
twoDaysAgo.setDate(twoDaysAgo.getDate() - 2);
const nextWeek = new Date(today);
nextWeek.setDate(nextWeek.getDate() + 7);

export const tasks: Task[] = [
  // Project 1
  {
    id: 'task-1',
    title: 'Design new homepage mockups',
    description: 'Create several design options for the new homepage.',
    status: 'in-progress',
    priority: 'high',
    dueDate: tomorrow.toISOString(),
    projectId: 'proj-1',
    assigneeIds: ['user-1'],
    tags: ['design', 'UI/UX'],
    attachments: [],
  },
  {
    id: 'task-2',
    title: 'Develop user authentication flow',
    description: 'Implement login and registration pages.',
    status: 'todo',
    priority: 'urgent',
    dueDate: nextWeek.toISOString(),
    projectId: 'proj-1',
    assigneeIds: ['user-2'],
    tags: ['development', 'backend'],
    attachments: [],
  },
  {
    id: 'task-3',
    title: 'Review competitor websites',
    description: 'Analyze top 5 competitors for design inspiration.',
    status: 'done',
    priority: 'medium',
    dueDate: yesterday.toISOString(),
    projectId: 'proj-1',
    assigneeIds: ['user-1'],
    tags: ['research'],
    attachments: [],
  },
  // Project 2
  {
    id: 'task-4',
    title: 'Plan App Store submission',
    description: 'Prepare all necessary assets and metadata for App Store.',
    status: 'backlog',
    priority: 'high',
    dueDate: nextWeek.toISOString(),
    projectId: 'proj-2',
    assigneeIds: ['user-2', 'user-3'],
    tags: ['release', 'planning'],
    attachments: [{ name: 'submission_guidelines.pdf', url: '#' }],
  },
  {
    id: 'task-5',
    title: 'Fix crashing bug on Android',
    description: 'Investigate and fix the crash reported by QA team.',
    status: 'in-progress',
    priority: 'urgent',
    dueDate: today.toISOString(),
    projectId: 'proj-2',
    assigneeIds: ['user-3'],
    tags: ['bug', 'android'],
    attachments: [],
  },
    {
    id: 'task-overdue-1',
    title: 'Write API documentation',
    description: 'Document all public API endpoints.',
    status: 'todo',
    priority: 'medium',
    dueDate: yesterday.toISOString(),
    projectId: 'proj-1',
    assigneeIds: ['user-2'],
    tags: ['docs'],
    attachments: [],
    },
    {
    id: 'task-done-2',
    title: 'Deploy staging environment',
    description: 'Setup and deploy the latest build to the staging server.',
    status: 'done',
    priority: 'high',
    dueDate: twoDaysAgo.toISOString(),
    projectId: 'proj-2',
    assigneeIds: ['user-2'],
    tags: ['devops', 'deployment'],
    attachments: [],
  },
];
