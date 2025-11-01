import ProjectsPage from '../projects';
import { useEffect } from 'react';
import { initializeMockData } from '@/lib/mockData';

export default function ProjectsPageExample() {
  useEffect(() => {
    initializeMockData();
  }, []);

  return <ProjectsPage />;
}
