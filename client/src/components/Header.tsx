import { SidebarTrigger } from '@/components/ui/sidebar';
import { ThemeToggle } from './ThemeToggle';
import { Bell } from 'lucide-react';
import { Button } from './ui/button';

export function Header() {
  return (
    <header className="flex items-center justify-between h-16 px-4 border-b" data-testid="header-main">
      <div className="flex items-center gap-4">
        <SidebarTrigger data-testid="button-sidebar-toggle" />
        <h1 className="text-lg font-semibold">Business Management System</h1>
      </div>
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" data-testid="button-notifications">
          <Bell className="h-5 w-5" />
        </Button>
        <ThemeToggle />
      </div>
    </header>
  );
}
