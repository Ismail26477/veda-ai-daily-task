import { useState, useEffect } from 'react';
import { Task, BusinessCategory, Priority, TaskStatus } from '@/types/task';

const STORAGE_KEY = 'veda-ai-tasks';

const defaultTasks: Task[] = [
  {
    id: '1',
    title: 'Property viewing at Green Valley',
    description: 'Meet with client to show 3BHK apartment',
    priority: 'high',
    dueDate: new Date().toISOString().split('T')[0],
    time: '10:00',
    location: 'Green Valley Township, Sector 45',
    category: 'real-estate',
    status: 'pending',
    createdAt: new Date().toISOString(),
    clientName: 'Rajesh Kumar',
  },
  {
    id: '2',
    title: 'Facebook Ads Campaign Review',
    description: 'Analyze Q4 campaign performance and prepare report',
    priority: 'medium',
    dueDate: new Date().toISOString().split('T')[0],
    time: '14:00',
    category: 'digital-marketing',
    status: 'in-progress',
    createdAt: new Date().toISOString(),
  },
  {
    id: '3',
    title: 'Sprint Planning Meeting',
    description: 'Plan next sprint with development team',
    priority: 'high',
    dueDate: new Date().toISOString().split('T')[0],
    time: '11:00',
    category: 'software-dev',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
  {
    id: '4',
    title: 'Loan Application Follow-up',
    description: 'Follow up on pending home loan application',
    priority: 'medium',
    dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    time: '15:00',
    category: 'loan',
    status: 'pending',
    createdAt: new Date().toISOString(),
    clientName: 'Priya Sharma',
    followUpDate: new Date(Date.now() + 172800000).toISOString().split('T')[0],
  },
  {
    id: '5',
    title: 'Website SEO Audit',
    description: 'Complete SEO audit for client website',
    priority: 'low',
    dueDate: new Date(Date.now() + 172800000).toISOString().split('T')[0],
    time: '09:00',
    category: 'digital-marketing',
    status: 'pending',
    createdAt: new Date().toISOString(),
  },
];

export function useTasks() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      setTasks(JSON.parse(stored));
    } else {
      setTasks(defaultTasks);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultTasks));
    }
    setIsLoading(false);
  }, []);

  const saveTasks = (newTasks: Task[]) => {
    setTasks(newTasks);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks));
  };

  const addTask = (task: Omit<Task, 'id' | 'createdAt'>) => {
    const newTask: Task = {
      ...task,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    saveTasks([...tasks, newTask]);
    return newTask;
  };

  const updateTask = (id: string, updates: Partial<Task>) => {
    const updated = tasks.map((task) =>
      task.id === id ? { ...task, ...updates } : task
    );
    saveTasks(updated);
  };

  const deleteTask = (id: string) => {
    saveTasks(tasks.filter((task) => task.id !== id));
  };

  const getTasksByDate = (date: string) => {
    return tasks.filter((task) => task.dueDate === date);
  };

  const getTasksByCategory = (category: BusinessCategory) => {
    return tasks.filter((task) => task.category === category);
  };

  const getTodayTasks = () => {
    const today = new Date().toISOString().split('T')[0];
    return tasks.filter((task) => task.dueDate === today);
  };

  const getOverdueTasks = () => {
    const today = new Date().toISOString().split('T')[0];
    return tasks.filter(
      (task) => task.dueDate < today && task.status !== 'completed'
    );
  };

  const getUpcomingTasks = () => {
    const today = new Date().toISOString().split('T')[0];
    return tasks
      .filter((task) => task.dueDate > today)
      .sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  };

  const getStats = () => {
    const total = tasks.length;
    const completed = tasks.filter((t) => t.status === 'completed').length;
    const pending = tasks.filter((t) => t.status === 'pending').length;
    const inProgress = tasks.filter((t) => t.status === 'in-progress').length;

    const byCategory = {
      'real-estate': tasks.filter((t) => t.category === 'real-estate').length,
      'digital-marketing': tasks.filter((t) => t.category === 'digital-marketing').length,
      'software-dev': tasks.filter((t) => t.category === 'software-dev').length,
      loan: tasks.filter((t) => t.category === 'loan').length,
    };

    return { total, completed, pending, inProgress, byCategory };
  };

  return {
    tasks,
    isLoading,
    addTask,
    updateTask,
    deleteTask,
    getTasksByDate,
    getTasksByCategory,
    getTodayTasks,
    getOverdueTasks,
    getUpcomingTasks,
    getStats,
  };
}
