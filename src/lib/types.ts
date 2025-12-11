export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
};

export type Project = {
  id: string;
  name: string;
  color: string;
  ownerId: string;
  memberIds: string[];
};

export type Task = {
  id: string;
  title: string;
  description: string;
  status: 'todo' | 'in-progress' | 'done' | 'backlog';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  dueDate: string; // ISO string
  projectId: string;
  assigneeIds: string[];
  tags: string[];
  attachments: { name: string; url: string; }[];
};
