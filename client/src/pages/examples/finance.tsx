import FinancePage from '../finance';
import { useEffect } from 'react';
import { initializeMockData } from '@/lib/mockData';

export default function FinancePageExample() {
  useEffect(() => {
    initializeMockData();
  }, []);

  return <FinancePage />;
}
