import { Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarHeader, SidebarFooter } from '@/components/ui/sidebar';
import { LayoutDashboard, Flag, DollarSign, FileCheck, Users, FlagTriangleRight, LogOut, Settings } from 'lucide-react';
import { Link, useLocation } from 'wouter';
import { getUserRole } from '@/lib/subdomain';

interface AppSidebarProps {
  role?: 'campaign_manager' | 'admin';
}

export default function AppSidebar({ role: propRole }: AppSidebarProps) {
  const [location] = useLocation();
  const role = propRole || getUserRole();

  const campaignManagerItems = [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'My Campaigns', url: '/campaigns', icon: Flag },
    { title: 'Withdrawals', url: '/withdrawals', icon: DollarSign },
    { title: 'KYC Verification', url: '/kyc', icon: FileCheck },
  ];

  const adminItems = [
    { title: 'Dashboard', url: '/dashboard', icon: LayoutDashboard },
    { title: 'Users', url: '/users', icon: Users },
    { title: 'Campaigns', url: '/campaigns', icon: FlagTriangleRight },
    { title: 'Withdrawals', url: '/withdrawals', icon: DollarSign },
  ];

  const items = role === 'admin' ? adminItems : campaignManagerItems;

  return (
    <Sidebar>
      <SidebarHeader className="p-6">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-lg">B</span>
          </div>
          <span className="font-bold text-xl">Blueroots</span>
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>{role === 'admin' ? 'Admin Panel' : 'Campaign Manager'}</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={location === item.url}>
                    <Link href={item.url} data-testid={`link-${item.title.toLowerCase().replace(' ', '-')}`}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
      <SidebarFooter className="p-4 space-y-2">
        <SidebarMenuButton asChild>
          <Link href="/settings" data-testid="link-settings">
            <Settings className="w-4 h-4" />
            <span>Settings</span>
          </Link>
        </SidebarMenuButton>
        <SidebarMenuButton data-testid="button-logout" onClick={() => console.log('Logout clicked')}>
          <LogOut className="w-4 h-4" />
          <span>Logout</span>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
