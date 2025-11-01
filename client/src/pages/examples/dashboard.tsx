import DashboardPage from '../dashboard';
import { useEffect } from 'react';
import { initializeMockData } from '@/lib/mockData';

export default function DashboardPageExample() {
  useEffect(() => {
    initializeMockData();
  }, []);

  return <DashboardPage />;
}
