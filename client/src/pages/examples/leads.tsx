import LeadsPage from '../leads';
import { useEffect } from 'react';
import { initializeMockData } from '@/lib/mockData';
import { useAuthStore } from '@/stores/authStore';

export default function LeadsPageExample() {
  const { login } = useAuthStore();
  
  useEffect(() => {
    initializeMockData();
    login({
      id: '1',
      email: 'admin@business.com',
      name: 'Sarah Admin',
      password: 'admin123',
      role: 'admin',
      createdAt: new Date().toISOString(),
    });
  }, [login]);

  return <LeadsPage />;
}
