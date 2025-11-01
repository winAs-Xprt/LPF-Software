import { Header } from '../Header';
import { SidebarProvider } from '@/components/ui/sidebar';

export default function HeaderExample() {
  return (
    <SidebarProvider>
      <div className="h-screen w-full">
        <Header />
        <div className="p-8">
          <p className="text-muted-foreground">Content below header</p>
        </div>
      </div>
    </SidebarProvider>
  );
}
