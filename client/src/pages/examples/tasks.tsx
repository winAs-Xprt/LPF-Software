import TasksPage from '../tasks';
import { useEffect } from 'react';
import { initializeMockData } from '@/lib/mockData';

export default function TasksPageExample() {
  useEffect(() => {
    initializeMockData();
  }, []);

  return <TasksPage />;
}
