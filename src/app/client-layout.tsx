'use client';

import { usePathname } from 'next/navigation';
import { AppSidebar } from '@/widgets/sidebar';
import { SidebarProvider, SidebarInset } from '@/components/ui/sidebar';

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  
  if (pathname === '/login') {
    return <>{children}</>;
  }

  return (
    <SidebarProvider defaultOpen={true}>
      <AppSidebar />
      <SidebarInset>{children}</SidebarInset>
    </SidebarProvider>
  );
} 