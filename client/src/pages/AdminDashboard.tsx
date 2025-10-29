import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import AppSidebar from '@/components/AppSidebar';
import StatCard from '@/components/StatCard';
import DonationChart from '@/components/DonationChart';
import ThemeToggle from '@/components/ThemeToggle';
import { DollarSign, Users, Flag, AlertCircle } from 'lucide-react';
import { mockAdminStats, mockDonationTrends } from '@/lib/mockData';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function AdminDashboard() {
  const style = {
    '--sidebar-width': '16rem',
    '--sidebar-width-icon': '3rem',
  };

  const stats = mockAdminStats;

  // TODO: remove mock functionality
  const recentActivities = [
    { id: 1, action: 'New campaign created', user: 'John Smith', time: '2 hours ago' },
    { id: 2, action: 'KYC approved', user: 'Sarah Johnson', time: '5 hours ago' },
    { id: 3, action: 'Withdrawal processed', user: 'John Smith', time: '1 day ago' },
  ];

  return (
    <SidebarProvider style={style as React.CSSProperties}>
      <div className="flex h-screen w-full">
        <AppSidebar role="admin" />
        <div className="flex flex-col flex-1 overflow-hidden">
          <header className="flex items-center justify-between gap-4 p-4 border-b">
            <div className="flex items-center gap-4">
              <SidebarTrigger data-testid="button-sidebar-toggle" />
              <div>
                <h1 className="text-2xl font-semibold">Admin Dashboard</h1>
                <p className="text-sm text-muted-foreground">System overview and management</p>
              </div>
            </div>
            <ThemeToggle />
          </header>
          <main className="flex-1 overflow-y-auto p-6">
            <div className="max-w-7xl mx-auto space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard
                  label="Total Donations"
                  value={`$${stats.totalDonations?.toLocaleString()}`}
                  icon={DollarSign}
                  trend={{ value: 15.3, positive: true }}
                />
                <StatCard
                  label="Total Campaigns"
                  value={stats.totalCampaigns || 0}
                  icon={Flag}
                />
                <StatCard
                  label="Active Users"
                  value={stats.activeUsers || 0}
                  icon={Users}
                />
                <StatCard
                  label="Pending KYC"
                  value={stats.pendingKYC || 0}
                  icon={AlertCircle}
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <DonationChart data={mockDonationTrends} />

                <Card className="p-6">
                  <h3 className="text-lg font-semibold mb-4">Pending Actions</h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
                      <div>
                        <p className="font-medium">KYC Reviews</p>
                        <p className="text-sm text-muted-foreground">1 pending approval</p>
                      </div>
                      <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
                        Pending
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
                      <div>
                        <p className="font-medium">Campaign Approvals</p>
                        <p className="text-sm text-muted-foreground">1 awaiting review</p>
                      </div>
                      <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
                        Pending
                      </Badge>
                    </div>

                    <div className="flex items-center justify-between p-4 border rounded-lg hover-elevate">
                      <div>
                        <p className="font-medium">Withdrawal Requests</p>
                        <p className="text-sm text-muted-foreground">1 pending approval</p>
                      </div>
                      <Badge className="bg-yellow-500/10 text-yellow-700 border-yellow-500/20">
                        Pending
                      </Badge>
                    </div>
                  </div>
                </Card>
              </div>

              <Card className="p-6">
                <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {recentActivities.map((activity) => (
                    <div key={activity.id} className="flex items-center justify-between p-4 border rounded-lg">
                      <div>
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.user}</p>
                      </div>
                      <span className="text-sm text-muted-foreground">{activity.time}</span>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full mt-4" data-testid="button-view-all">
                  View All Activity
                </Button>
              </Card>
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
