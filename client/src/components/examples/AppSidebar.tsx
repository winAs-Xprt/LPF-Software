import { AppSidebar } from '../AppSidebar';
import { SidebarProvider } from '@/components/ui/sidebar';
import { useAuthStore } from '@/stores/authStore';
import { useEffect } from 'react';

export default function AppSidebarExample() {
  const { login } = useAuthStore();
  
  useEffect(() => {
    login({
      id: '1',
      email: 'admin@business.com',
      name: 'Sarah Admin',
      password: 'admin123',
      role: 'admin',
      createdAt: new Date().toISOString(),
    });
  }, [login]);

  return (
    <SidebarProvider>
      <div className="flex h-screen w-full">
        <AppSidebar />
        <div className="flex-1 p-8">
          <h2 className="text-2xl font-semibold">Main Content Area</h2>
          <p className="text-muted-foreground mt-2">The sidebar navigation is on the left</p>
        </div>
      </div>
    </SidebarProvider>
  );
}
